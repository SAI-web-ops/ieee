import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, 
  Send, 
  Mic, 
  MicOff, 
  Paperclip, 
  Smile, 
  X, 
  RotateCcw,
  Settings,
  MessageCircle,
  BookOpen,
  Lightbulb,
  HelpCircle
} from 'lucide-react';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type: 'text' | 'suggestion' | 'resource';
  suggestions?: string[];
  resources?: Array<{
    title: string;
    description: string;
    url: string;
    type: 'video' | 'article' | 'interactive';
  }>;
}

const ChatbotPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Hello! I\'m your AI learning assistant. I can help you with questions, suggest learning resources, and guide you through your educational journey. What would you like to learn about today?',
      sender: 'bot',
      timestamp: new Date(),
      type: 'text',
      suggestions: [
        'Help me with math problems',
        'Find resources for Python programming',
        'Explain photosynthesis',
        'Practice Spanish vocabulary'
      ]
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: generateBotResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date(),
        type: 'text',
        suggestions: generateSuggestions(inputMessage),
        resources: generateResources(inputMessage)
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('math') || input.includes('algebra') || input.includes('calculus')) {
      return 'I\'d be happy to help you with mathematics! I can assist with algebra, geometry, calculus, and more. What specific math topic or problem would you like to work on?';
    } else if (input.includes('python') || input.includes('programming') || input.includes('code')) {
      return 'Great choice! Python is an excellent programming language to learn. I can help you with syntax, concepts, debugging, and best practices. What aspect of Python would you like to explore?';
    } else if (input.includes('science') || input.includes('biology') || input.includes('chemistry')) {
      return 'Science is fascinating! I can help explain scientific concepts, provide examples, and suggest experiments. Which branch of science interests you most?';
    } else if (input.includes('language') || input.includes('spanish') || input.includes('french')) {
      return 'Language learning is a wonderful journey! I can help with vocabulary, grammar, pronunciation, and cultural context. Which language are you studying?';
    } else {
      return 'That\'s an interesting question! I\'m here to help you learn and understand various topics. Could you provide more details about what you\'d like to know?';
    }
  };

  const generateSuggestions = (userInput: string): string[] => {
    const input = userInput.toLowerCase();
    
    if (input.includes('math')) {
      return ['Solve quadratic equations', 'Learn calculus basics', 'Practice geometry problems', 'Understand statistics'];
    } else if (input.includes('python')) {
      return ['Python syntax basics', 'Data structures in Python', 'Python for data science', 'Build a simple project'];
    } else if (input.includes('science')) {
      return ['Cell biology concepts', 'Chemical reactions', 'Physics principles', 'Scientific method'];
    } else {
      return ['Ask a specific question', 'Find learning resources', 'Get study tips', 'Practice with exercises'];
    }
  };

  const generateResources = (userInput: string) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('math')) {
      return [
        {
          title: 'Khan Academy Algebra Course',
          description: 'Comprehensive algebra course with video lessons and practice exercises',
          url: '#',
          type: 'video' as const
        },
        {
          title: 'Interactive Math Problems',
          description: 'Practice problems with step-by-step solutions',
          url: '#',
          type: 'interactive' as const
        }
      ];
    } else if (input.includes('python')) {
      return [
        {
          title: 'Python for Beginners',
          description: 'Complete Python tutorial for absolute beginners',
          url: '#',
          type: 'video' as const
        },
        {
          title: 'Python Documentation',
          description: 'Official Python documentation and reference',
          url: '#',
          type: 'article' as const
        }
      ];
    }
    return [];
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
    setShowSuggestions(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([messages[0]]); // Keep the initial bot message
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white font-display">AI Learning Assistant</h1>
                <p className="text-white/70">Your intelligent companion for learning</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={clearChat}
                className="btn-secondary flex items-center space-x-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Clear Chat</span>
              </button>
              <button className="btn-secondary p-3">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Chat Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card p-0 h-[600px] flex flex-col"
        >
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-3 max-w-[80%] ${
                    message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}>
                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.sender === 'user' 
                        ? 'bg-gradient-to-r from-accent-500 to-primary-500' 
                        : 'bg-gradient-to-r from-primary-500 to-accent-500'
                    }`}>
                      {message.sender === 'user' ? (
                        <span className="text-white text-sm font-semibold">U</span>
                      ) : (
                        <Bot className="w-4 h-4 text-white" />
                      )}
                    </div>

                    {/* Message Content */}
                    <div className={`rounded-2xl px-4 py-3 ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white'
                        : 'bg-white/10 text-white border border-white/20'
                    }`}>
                      <p className="whitespace-pre-wrap">{message.content}</p>
                      
                      {/* Suggestions */}
                      {message.suggestions && message.suggestions.length > 0 && (
                        <div className="mt-3 space-y-2">
                          <p className="text-sm opacity-70">Quick suggestions:</p>
                          <div className="flex flex-wrap gap-2">
                            {message.suggestions.map((suggestion, idx) => (
                              <button
                                key={idx}
                                onClick={() => handleSuggestionClick(suggestion)}
                                className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded-full text-sm transition-colors"
                              >
                                {suggestion}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Resources */}
                      {message.resources && message.resources.length > 0 && (
                        <div className="mt-3 space-y-2">
                          <p className="text-sm opacity-70">Helpful resources:</p>
                          {message.resources.map((resource, idx) => (
                            <div key={idx} className="p-3 bg-white/10 rounded-lg">
                              <div className="flex items-start space-x-2">
                                {resource.type === 'video' && <BookOpen className="w-4 h-4 text-primary-400 mt-0.5" />}
                                {resource.type === 'article' && <MessageCircle className="w-4 h-4 text-primary-400 mt-0.5" />}
                                {resource.type === 'interactive' && <Lightbulb className="w-4 h-4 text-primary-400 mt-0.5" />}
                                <div>
                                  <h4 className="font-medium text-sm">{resource.title}</h4>
                                  <p className="text-xs opacity-70">{resource.description}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="text-xs opacity-50 mt-2">
                        {message.timestamp.toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-white/10 border border-white/20 rounded-2xl px-4 py-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-white/20 p-4">
            {/* Quick Actions */}
            {showSuggestions && (
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {[
                    'Help me with math',
                    'Explain a concept',
                    'Find learning resources',
                    'Practice problems'
                  ].map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-sm text-white/80 hover:text-white transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-end space-x-3">
              <div className="flex-1 relative">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about your studies..."
                  className="block w-full px-4 py-3 pr-12 border border-white/20 rounded-xl bg-white/5 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 resize-none"
                  rows={1}
                  style={{ minHeight: '48px', maxHeight: '120px' }}
                />
                <div className="absolute right-3 bottom-3 flex items-center space-x-2">
                  <button className="p-1 text-white/60 hover:text-white transition-colors">
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <button className="p-1 text-white/60 hover:text-white transition-colors">
                    <Smile className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <button
                  onClick={() => setIsRecording(!isRecording)}
                  className={`p-3 rounded-xl transition-colors ${
                    isRecording 
                      ? 'bg-red-500 hover:bg-red-600 text-white' 
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >
                  {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  className="p-3 bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 text-white rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Help Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center mx-auto mb-4">
              <HelpCircle className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Ask Questions</h3>
            <p className="text-white/70 text-sm">
              Get instant help with homework, concepts, and study materials
            </p>
          </div>

          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Find Resources</h3>
            <p className="text-white/70 text-sm">
              Discover curated learning materials and practice exercises
            </p>
          </div>

          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Get Suggestions</h3>
            <p className="text-white/70 text-sm">
              Receive personalized learning recommendations and study tips
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ChatbotPage;
