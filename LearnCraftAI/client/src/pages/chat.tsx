import { useState } from "react";
import { MessageSquareText } from "lucide-react";
import { ChatMessage } from "@/components/chat-message";
import { ChatInput } from "@/components/chat-input";
import { PdfViewer } from "@/components/pdf-viewer";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: { page: number; snippet: string }[];
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [uploadedPdf, setUploadedPdf] = useState<File | null>(null);
  const [pdfId, setPdfId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
    };
    setMessages((prev) => [...prev, userMessage]);

    if (!pdfId) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Please upload a PDF first so I can answer your questions based on its content.",
        citations: [],
      };
      setMessages((prev) => [...prev, errorMessage]);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: content, pdfId }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();
      
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.answer,
        citations: data.citations || [],
      };
      setMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        title: "Error",
        description: "Failed to get AI response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = async (file: File) => {
    setUploadedPdf(file);
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("pdf", file);

      const response = await fetch("/api/pdf/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to upload PDF");
      }

      const data = await response.json();
      setPdfId(data.id);

      const uploadMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content: `I've successfully processed "${file.name}". You can now ask me questions about this document, and I'll provide answers with citations from the PDF.`,
      };
      setMessages((prev) => [...prev, uploadMessage]);

      toast({
        title: "PDF Uploaded",
        description: `${file.name} has been processed successfully.`,
      });
    } catch (error) {
      console.error("Error uploading PDF:", error);
      setUploadedPdf(null);
      toast({
        title: "Upload Failed",
        description: "Failed to upload PDF. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full">
      {uploadedPdf && (
        <div className="w-1/2 border-r p-4">
          <PdfViewer 
            file={uploadedPdf} 
            onClose={() => {
              setUploadedPdf(null);
              setPdfId(null);
            }} 
          />
        </div>
      )}
      
      <div className={`flex flex-col ${uploadedPdf ? 'w-1/2' : 'w-full'}`}>
        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-4">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <MessageSquareText className="w-8 h-8 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-semibold mb-2">Start a conversation</h2>
              <p className="text-sm text-muted-foreground max-w-md">
                Upload a PDF using the paperclip icon below, then ask questions to get AI-powered answers with citations
              </p>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto p-4 space-y-6">
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  role={message.role}
                  content={message.content}
                  citations={message.citations}
                />
              ))}
              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  </div>
                  <div className="bg-muted text-foreground rounded-2xl px-4 py-3">
                    <p className="text-sm">Thinking...</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        <ChatInput 
          onSendMessage={handleSendMessage} 
          onFileUpload={handleFileUpload}
        />
      </div>
    </div>
  );
}
