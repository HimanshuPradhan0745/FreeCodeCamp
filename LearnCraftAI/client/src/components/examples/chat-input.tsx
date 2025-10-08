import { ChatInput } from "../chat-input";

export default function ChatInputExample() {
  return (
    <div className="h-32 relative">
      <ChatInput 
        onSendMessage={(msg) => console.log("Message sent:", msg)} 
        onFileUpload={(file) => console.log("File uploaded:", file.name)}
      />
    </div>
  );
}
