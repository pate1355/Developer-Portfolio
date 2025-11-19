import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI, Chat } from '@google/genai';
import { PERSONAL_INFO, SKILLS, PROJECTS, RESUME_DATA } from '../constants';
import { GuideBotIcon, CloseIcon, SendIcon, SparklesIcon } from './Icons';

// Type for chat messages
type Message = {
    sender: 'user' | 'ai';
    text: string;
};

// Format constants into a string for the AI context
const contextString = `
  Name: ${PERSONAL_INFO.name}
  Role: ${PERSONAL_INFO.role}
  Bio: ${PERSONAL_INFO.bio}
  Skills: ${SKILLS.map(s => s.name).join(', ')}
  Projects: ${PROJECTS.map(p => `Title: ${p.title}, Description: ${p.description}`).join('; ')}
  Resume: ${RESUME_DATA.map(r => `${r.date} - ${r.title} at ${r.company}: ${r.description}`).join('; ')}
`;

const AIAssistant: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [chat, setChat] = useState<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Initialize the chat session
    useEffect(() => {
        const initChat = async () => {
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
                const newChat = ai.chats.create({
                    model: 'gemini-2.5-flash',
                    config: {
                        systemInstruction: `You are an AI assistant for ${PERSONAL_INFO.name}, a software developer. Your name is GuideBot. Your personality is friendly, helpful, and slightly witty. You are an expert on ${PERSONAL_INFO.name}'s skills, projects, and career journey. Use the provided context to answer questions. If a question is outside of this context, politely state that you can only answer questions about ${PERSONAL_INFO.name}. Keep your answers concise and engaging. Context: ${contextString}`,
                    },
                });
                setChat(newChat);
                setMessages([{ sender: 'ai', text: `Hi! I'm GuideBot, ${PERSONAL_INFO.name}'s AI assistant. Ask me anything about his skills, projects, or career journey!` }]);
            } catch (error) {
                console.error("Failed to initialize chat:", error);
                setMessages([{ sender: 'ai', text: 'Sorry, I am having trouble connecting right now.' }]);
            }
        };
        if (isOpen && !chat) {
            initChat();
        }
    }, [isOpen, chat]);

    // Scroll to the bottom of the chat on new messages
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading || !chat) return;

        const userMessage: Message = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await chat.sendMessage({ message: input });
            const aiMessage: Message = { sender: 'ai', text: response.text };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error("AI chat error:", error);
            const errorMessage: Message = { sender: 'ai', text: "I'm sorry, I encountered an error. Please try again." };
            setMessages(prev => [...prev, errorMessage]);
        }
        setIsLoading(false);
    };

    return (
        <div className="fixed bottom-4 right-4 z-[100]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="w-[calc(100vw-2rem)] sm:w-96 h-[70vh] sm:h-[600px] bg-white dark:bg-gray-800 rounded-xl shadow-2xl flex flex-col overflow-hidden origin-bottom-right"
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 50 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
                            <div className="flex items-center gap-2">
                                <SparklesIcon className="w-6 h-6 text-light-primary dark:text-dark-primary" />
                                <h3 className="font-bold text-lg">AI Assistant</h3>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                                <CloseIcon className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-grow p-4 overflow-y-auto">
                            <div className="flex flex-col gap-4">
                                {messages.map((msg, index) => (
                                    <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[80%] p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-light-primary dark:bg-dark-primary text-white rounded-br-none' : 'bg-gray-200 dark:bg-gray-700 rounded-bl-none'}`}>
                                            <p className="text-sm">{msg.text}</p>
                                        </div>
                                    </div>
                                ))}
                                {isLoading && (
                                    <div className="flex justify-start">
                                        <div className="max-w-[80%] p-3 rounded-2xl bg-gray-200 dark:bg-gray-700 rounded-bl-none">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div ref={messagesEndRef} />
                            </div>
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 dark:border-gray-700 flex-shrink-0">
                            <div className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Ask about my projects..."
                                    className="w-full px-4 py-2 bg-light-bg dark:bg-gray-700 border-transparent rounded-full focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary outline-none transition"
                                    disabled={isLoading}
                                />
                                <button type="submit" disabled={isLoading || !input.trim()} className="p-3 bg-light-primary dark:bg-dark-primary text-white rounded-full disabled:opacity-50 hover:opacity-90 transition-opacity">
                                    <SendIcon className="w-5 h-5" />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="w-16 h-16 text-light-primary dark:text-dark-primary cursor-pointer flex-shrink-0"
                aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
            >
                {isOpen ? null : <GuideBotIcon className="w-full h-full drop-shadow-lg" />}
            </motion.button>
        </div>
    );
};

export default AIAssistant;