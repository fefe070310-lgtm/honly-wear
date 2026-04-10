"use client";

import { useChat, type Message } from 'ai/react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function LiveChat() {
    const [isOpen, setIsOpen] = useState(false);
    const { messages, input, handleInputChange, handleSubmit, isLoading, error } = useChat({
        api: '/api/chat',
        initialMessages: [
            { id: '1', role: 'assistant', content: 'Graça e paz! Bem-vindo à Holy Wear. Como posso te ajudar hoje?' }
        ],
        onError: (err: Error) => {
            console.error(err);
        }
    });

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">

            {/* Widget Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="w-14 h-14 bg-black text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform animate-bounce-slow"
                    aria-label="Abrir Chat ao Vivo"
                >
                    <MessageSquare className="w-6 h-6" />
                    <span className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-primary text-[8px] justify-center items-center text-black font-bold">1</span>
                    </span>
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="w-[350px] sm:w-[400px] h-[500px] bg-background border border-border shadow-2xl rounded-t-xl rounded-bl-xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-300">

                    {/* Header */}
                    <div className="bg-black text-white p-4 flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                            </span>
                            <div>
                                <h3 className="font-bold text-sm tracking-widest font-serif">Mensageiro IA</h3>
                                <p className="text-[10px] text-zinc-400 uppercase tracking-wider">Online - Holy Wear</p>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-white transition">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 p-4 overflow-y-auto bg-zinc-50/50 flex flex-col gap-4">
                        {messages.map((m: Message) => (
                            <div key={m.id} className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
                                <div className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-xs ${m.role === 'user' ? 'bg-primary text-primary-foreground font-bold' : 'bg-black text-white'}`}>
                                    {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                                </div>
                                <div className={`p-3 text-sm leading-relaxed shadow-sm ${m.role === 'user'
                                    ? 'bg-primary text-primary-foreground rounded-l-xl rounded-br-xl'
                                    : 'bg-white border border-border rounded-r-xl rounded-bl-xl text-zinc-800'
                                    }`}>
                                    {m.content}
                                </div>
                            </div>
                        ))}

                        {isLoading && (
                            <div className="flex gap-3 max-w-[85%] self-start">
                                <div className="w-8 h-8 shrink-0 rounded-full bg-black text-white flex items-center justify-center">
                                    <Bot className="w-4 h-4" />
                                </div>
                                <div className="p-3 bg-white border border-border rounded-r-xl rounded-bl-xl flex items-center gap-1">
                                    <span className="w-2 h-2 bg-zinc-300 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                    <span className="w-2 h-2 bg-zinc-300 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                    <span className="w-2 h-2 bg-zinc-300 rounded-full animate-bounce"></span>
                                </div>
                            </div>
                        )}

                        {/* Error Fallback */}
                        {error && (
                            <div className="p-3 text-xs bg-red-50 text-red-600 border border-red-200 rounded-md text-center">
                                O assistente não conseguiu se conectar agora. Nossa equipe humana em breve entrará em contato.
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white border-t border-border">
                        <form onSubmit={handleSubmit} className="relative flex items-center">
                            <input
                                value={input}
                                onChange={handleInputChange}
                                placeholder="Digite sua mensagem..."
                                className="w-full bg-zinc-100 border border-border rounded-full py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition"
                            />
                            <button
                                type="submit"
                                disabled={isLoading || !input.trim()}
                                className="absolute right-2 w-8 h-8 flex items-center justify-center bg-black text-white rounded-full hover:bg-black/80 disabled:opacity-50 transition"
                            >
                                <Send className="w-4 h-4 ml-0.5" />
                            </button>
                        </form>
                    </div>

                </div>
            )}
        </div>
    );
}
