import { useState, useRef, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { Send, MessageSquare, Bot, User, Trash2, AlertCircle, Sparkles } from 'lucide-react';

const Chatbot = () => {
    const { user } = useContext(AuthContext);
    const [messages, setMessages] = useState([
        { 
            role: 'assistant', 
            content: "Hello! I'm your ECET Prep Assistant. Ask me anything about the ECET syllabus, numerical problems, or theory topics!",
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMessage = { role: 'user', content: input, timestamp: new Date() };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const { data } = await axios.post('http://localhost:5001/api/chatbot', 
                { message: input },
                { headers: { Authorization: `Bearer ${user.token}` } }
            );
            
            const botMessage = { role: 'assistant', content: data.reply, timestamp: new Date() };
            setMessages(prev => [...prev, botMessage]);
        } catch (err) {
            console.error('Chatbot error:', err);
            const errorMessage = { 
                role: 'assistant', 
                content: "Sorry, I'm having trouble connecting. Please try again later.", 
                timestamp: new Date(),
                isError: true
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    const clearChat = () => {
        setMessages([messages[0]]);
    };

    if (!user) {
        return (
            <div className="max-w-2xl mx-auto mt-20 text-center p-12 bg-white rounded-2xl shadow-lg border border-gray-100">
                <Bot className="w-16 h-16 text-gray-400 mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Please Login to Use AI Chatbot</h2>
                <p className="text-gray-600 mb-8">AI Doubt Solving is exclusively available for registered students.</p>
                <div className="flex justify-center space-x-4">
                    <a href="/login" className="bg-primary-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-primary-700">Login Now</a>
                    <a href="/register" className="border border-gray-300 px-8 py-3 rounded-lg font-bold hover:bg-gray-50">Register</a>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto h-[calc(100vh-160px)] flex flex-col bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="bg-primary-600 p-6 flex items-center justify-between text-white">
                <div className="flex items-center space-x-4">
                    <div className="bg-white/20 p-2 rounded-xl">
                        <Sparkles className="w-6 h-6 text-yellow-300" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">AI Doubt Solver</h2>
                        <p className="text-xs text-primary-100 font-medium uppercase tracking-wider">ECET Syllabus Only</p>
                    </div>
                </div>
                <button 
                    onClick={clearChat}
                    className="p-2 hover:bg-white/10 rounded-lg transition"
                    title="Clear Chat"
                >
                    <Trash2 className="w-5 h-5" />
                </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-gray-50/50">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`flex max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-sm ${
                                msg.role === 'user' ? 'bg-primary-100 ml-3' : 'bg-white border border-gray-200 mr-3'
                            }`}>
                                {msg.role === 'user' ? <User className="w-5 h-5 text-primary-600" /> : <Bot className="w-5 h-5 text-primary-600" />}
                            </div>
                            <div className={`p-4 rounded-2xl shadow-sm ${
                                msg.role === 'user' 
                                    ? 'bg-primary-600 text-white rounded-tr-none' 
                                    : msg.isError 
                                        ? 'bg-red-50 text-red-700 border border-red-100 rounded-tl-none' 
                                        : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                            }`}>
                                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                                <span className={`text-[10px] block mt-2 opacity-50 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-white border border-gray-100 p-4 rounded-2xl flex items-center space-x-2">
                            <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" />
                            <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                            <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce [animation-delay:0.4s]" />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-6 bg-white border-t border-gray-100">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Ask your doubt here (e.g., Explain Matrices in ECET)..."
                        className="w-full pl-6 pr-16 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        disabled={loading}
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || loading}
                        className="absolute right-3 top-2.5 bg-primary-600 text-white p-2.5 rounded-xl hover:bg-primary-700 disabled:bg-gray-300 transition shadow-md"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </div>
                <p className="text-center text-[10px] text-gray-400 mt-4 uppercase font-bold tracking-widest">
                    AI can make mistakes. Verify important info.
                </p>
            </form>
        </div>
    );
};

export default Chatbot;
