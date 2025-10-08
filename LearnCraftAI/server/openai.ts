import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface Citation {
  page: number;
  snippet: string;
}

export async function answerQuestionFromPdf(
  question: string,
  pdfText: string,
  pdfFilename: string
): Promise<{ answer: string; citations: Citation[] }> {
  try {
    // For now, we'll use a simple approach: pass the PDF text as context
    // In a full RAG implementation, we would chunk the text, create embeddings, and retrieve relevant chunks
    
    const prompt = `You are an AI assistant helping users understand PDF documents. 

PDF Document: "${pdfFilename}"
Content: ${pdfText.substring(0, 8000)} ${pdfText.length > 8000 ? '...(truncated)' : ''}

User Question: ${question}

Please provide a helpful and accurate answer based on the PDF content. If you reference specific information, mention which part of the document it comes from.

Format your response as JSON with this structure:
{
  "answer": "Your detailed answer here",
  "citations": [
    {
      "page": 1,
      "snippet": "Relevant text snippet from the PDF"
    }
  ]
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a helpful AI assistant that answers questions based on PDF documents. Always provide accurate information and cite sources when possible."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 2048,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      answer: result.answer || "I couldn't generate a response. Please try again.",
      citations: result.citations || []
    };
  } catch (error) {
    console.error("Error calling OpenAI:", error);
    throw new Error("Failed to generate AI response");
  }
}

export async function generateQuizFromPdf(
  pdfText: string,
  questionType: "mcq" | "saq" | "laq",
  questionCount: number
): Promise<any[]> {
  try {
    const prompt = `Based on the following PDF content, generate ${questionCount} ${questionType.toUpperCase()} questions.

PDF Content: ${pdfText.substring(0, 8000)} ${pdfText.length > 8000 ? '...(truncated)' : ''}

Question Types:
- MCQ: Multiple Choice Questions with 4 options
- SAQ: Short Answer Questions  
- LAQ: Long Answer Questions

Generate ${questionCount} ${questionType.toUpperCase()} questions with answers and explanations.

Format as JSON:
{
  "questions": [
    {
      "question": "Question text",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "correctAnswer": 0,
      "explanation": "Explanation text"
    }
  ]
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are an expert educator creating quiz questions from educational content."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 4096,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result.questions || [];
  } catch (error) {
    console.error("Error generating quiz:", error);
    throw new Error("Failed to generate quiz");
  }
}
