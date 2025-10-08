import { ChatMessage } from "../chat-message";

export default function ChatMessageExample() {
  return (
    <div className="space-y-4 p-4 max-w-4xl">
      <ChatMessage
        role="user"
        content="What are the main topics covered in the uploaded PDF?"
      />
      <ChatMessage
        role="assistant"
        content="Based on the uploaded PDF, the main topics covered include machine learning fundamentals, neural networks, and deep learning architectures. The document also discusses practical applications and implementation strategies."
        citations={[
          { page: 3, snippet: "Machine learning fundamentals..." },
          { page: 15, snippet: "Neural network architectures..." },
        ]}
      />
    </div>
  );
}
