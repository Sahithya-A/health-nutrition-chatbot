import { useState, useRef, useEffect, useCallback } from "react";
import { ChatMessage, BotResponse, getResponse, calculateBmi, BmiResult, QUICK_PROMPTS } from "@/lib/chatbot";

export type MessageState = ChatMessage & {
  bmiResult?: BmiResult;
  isBmiPrompt?: boolean;
};

export function useChat() {
  const [messages, setMessages] = useState<MessageState[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    // Initial welcome message
    const botResponse = getResponse("hello");
    if (botResponse.type === "text") {
      setMessages([
        {
          id: Date.now().toString(),
          role: "bot",
          text: botResponse.text,
          timestamp: new Date(),
        },
      ]);
    }
  }, []);

  const sendMessage = useCallback((text: string) => {
    const userMsg: MessageState = {
      id: Date.now().toString(),
      role: "user",
      text,
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const botResponse = getResponse(text);
      
      const botMsg: MessageState = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        text: botResponse.type === "text" ? botResponse.text : botResponse.type === "goodbye" ? "It was great talking to you. Take care and stay healthy! Goodbye!" : "Please provide your height and weight to calculate your BMI.",
        timestamp: new Date(),
        isBmiPrompt: botResponse.type === "bmi_prompt"
      };
      
      setMessages((prev) => [...prev, botMsg]);
    }, 600);
  }, []);

  const submitBmi = useCallback((weight: number, height: number, msgId: string) => {
    const result = calculateBmi(weight, height);
    
    setMessages((prev) => 
      prev.map((msg) => 
        msg.id === msgId 
          ? { ...msg, isBmiPrompt: false, bmiResult: result } 
          : msg
      )
    );
  }, []);

  return {
    messages,
    isTyping,
    sendMessage,
    submitBmi,
    QUICK_PROMPTS
  };
}
