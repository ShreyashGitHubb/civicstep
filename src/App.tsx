import React from 'react';
import { ChatWindow } from './components/ChatWindow';
import { DynamicCanvas } from './components/DynamicCanvas';
import { Message, WidgetData } from './types';
import { chatWithGemini } from './services/geminiService';

export default function App() {
  const [messages, setMessages] = React.useState<Message[]>([
    {
      role: 'model',
      content: "Hi there! I'm your CivicStep Copilot. My mission is to make the election cycle clear, personalized, and even a bit of fun for you. Where should we start? Tell me a bit about your status (Are you registered? What state are you in?) or ask me anything about the <jargon term=\"Electoral Process\" explanation=\"The set of rules and steps used to elect representatives, like a roadmap for picking leaders.\">electoral process</jargon>!",
    },
  ]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [activeWidget, setActiveWidget] = React.useState<WidgetData | null>(null);

  const handleSendMessage = async (text: string) => {
    const newUserMessage: Message = { role: 'user', content: text };
    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    const response = await chatWithGemini(updatedMessages);

    const newModelMessage: Message = {
      role: 'model',
      content: response.content,
      widget: response.widget || undefined,
    };

    setMessages([...updatedMessages, newModelMessage]);
    
    if (response.widget) {
      setActiveWidget(response.widget);
    }
    
    setIsLoading(false);
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden selection:bg-indigo-100 selection:text-indigo-900">
      <ChatWindow
        messages={messages}
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
      />
      <DynamicCanvas widget={activeWidget} />
    </div>
  );
}
