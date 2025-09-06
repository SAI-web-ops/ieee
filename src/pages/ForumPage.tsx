import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  Plus, 
  Search, 
  Filter, 
  ThumbsUp, 
  ThumbsDown, 
  Reply, 
  Bookmark, 
  Clock, 
  User, 
  Award,
  TrendingUp,
  Star,
  ChevronDown,
  Image,
  Mic,
  Send
} from 'lucide-react';

interface Question {
  id: string;
  title: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    level: string;
    points: number;
  };
  tags: string[];
  upvotes: number;
  downvotes: number;
  replies: number;
  views: number;
  timestamp: string;
  isResolved: boolean;
  isBookmarked: boolean;
  hasImage?: boolean;
  hasAudio?: boolean;
}

interface Reply {
  id: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    level: string;
    points: number;
  };
  upvotes: number;
  downvotes: number;
  timestamp: string;
  isAccepted: boolean;
}

const ForumPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'unanswered' | 'trending' | 'my-questions'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewQuestion, setShowNewQuestion] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [newQuestion, setNewQuestion] = useState({
    title: '',
    content: '',
    tags: '',
    hasImage: false,
    hasAudio: false
  });

  const mockQuestions: Question[] = [];

  const mockReplies: Reply[] = [];

  const tabs = [
    { id: 'all', label: 'All Questions', icon: MessageCircle },
    { id: 'unanswered', label: 'Unanswered', icon: Clock },
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'my-questions', label: 'My Questions', icon: User }
  ];

  const handleSubmitQuestion = () => {
    // Handle question submission
    setShowNewQuestion(false);
    setNewQuestion({ title: '', content: '', tags: '', hasImage: false, hasAudio: false });
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Student': return 'bg-blue-500';
      case 'Teacher': return 'bg-green-500';
      case 'Professor': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-4 font-display">
                Community <span className="text-gradient">Forum</span>
              </h1>
              <p className="text-white/70 text-lg">
                Ask questions, share knowledge, and learn together
              </p>
            </div>
            <button
              onClick={() => setShowNewQuestion(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Ask Question</span>
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search and Filters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card p-6 mb-6"
            >
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-white/40" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search questions, topics, or users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-white/20 rounded-xl bg-white/5 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                  />
                </div>
                <button className="btn-secondary flex items-center space-x-2 px-4 py-3">
                  <Filter className="w-5 h-5" />
                  <span>Filters</span>
                </button>
              </div>
            </motion.div>

            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card p-2 mb-6"
            >
              <div className="flex space-x-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg transition-all duration-300 ${
                        activeTab === tab.id
                          ? 'bg-white/20 text-white'
                          : 'text-white/70 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="hidden sm:inline">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Questions List */}
            <div className="space-y-4">
              {mockQuestions.map((question, index) => (
                <motion.div
                  key={question.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="card p-6 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                  onClick={() => setSelectedQuestion(question)}
                >
                  <div className="flex items-start space-x-4">
                    {/* Vote Section */}
                    <div className="flex flex-col items-center space-y-2">
                      <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                        <ThumbsUp className="w-5 h-5 text-white/60 hover:text-green-400" />
                      </button>
                      <span className="text-lg font-semibold text-white">{question.upvotes - question.downvotes}</span>
                      <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                        <ThumbsDown className="w-5 h-5 text-white/60 hover:text-red-400" />
                      </button>
                    </div>

                    {/* Question Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg font-semibold text-white hover:text-primary-300 transition-colors">
                          {question.title}
                        </h3>
                        <div className="flex items-center space-x-2">
                          {question.isResolved && (
                            <span className="px-2 py-1 bg-green-500 text-white text-xs rounded-full">
                              Resolved
                            </span>
                          )}
                          <button className="p-2 text-white/60 hover:text-white transition-colors">
                            <Bookmark className={`w-4 h-4 ${question.isBookmarked ? 'fill-current text-yellow-400' : ''}`} />
                          </button>
                        </div>
                      </div>

                      <p className="text-white/70 mb-4 line-clamp-2">
                        {question.content}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {question.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-2 py-1 bg-orangeBright-500/20 text-orangeBright-300 text-xs rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Meta Info */}
                      <div className="flex items-center justify-between text-sm text-white/60">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2">
                            <div className={`w-8 h-8 ${getLevelColor(question.author.level)} rounded-full flex items-center justify-center text-white text-xs font-semibold`}>
                              {question.author.avatar}
                            </div>
                            <div>
                              <div className="text-white font-medium">{question.author.name}</div>
                              <div className="text-xs text-white/50">{question.author.level} • {question.author.points} points</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Reply className="w-4 h-4" />
                            <span>{question.replies} replies</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{question.timestamp}</span>
                          </div>
                          {question.hasImage && (
                            <div className="flex items-center space-x-1">
                              <Image className="w-4 h-4" />
                            </div>
                          )}
                          {question.hasAudio && (
                            <div className="flex items-center space-x-1">
                              <Mic className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {/* Top Contributors */}
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
                  <Award className="w-5 h-5 text-yellow-400" />
                  <span>Top Contributors</span>
                </h3>
                <div className="space-y-3">
                </div>
              </div>

              {/* Popular Tags */}
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Popular Tags</h3>
                <div className="flex flex-wrap gap-2">
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* New Question Modal */}
      <AnimatePresence>
        {showNewQuestion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={() => setShowNewQuestion(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="card p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold text-white mb-6">Ask a Question</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Question Title</label>
                  <input
                    type="text"
                    value={newQuestion.title}
                    onChange={(e) => setNewQuestion({ ...newQuestion, title: e.target.value })}
                    placeholder="What's your question?"
                    className="block w-full px-4 py-3 border border-white/20 rounded-xl bg-white/5 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Question Details</label>
                  <textarea
                    value={newQuestion.content}
                    onChange={(e) => setNewQuestion({ ...newQuestion, content: e.target.value })}
                    placeholder="Provide more details about your question..."
                    rows={6}
                    className="block w-full px-4 py-3 border border-white/20 rounded-xl bg-white/5 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Tags</label>
                  <input
                    type="text"
                    value={newQuestion.tags}
                    onChange={(e) => setNewQuestion({ ...newQuestion, tags: e.target.value })}
                    placeholder="Add tags separated by commas (e.g., Mathematics, Algebra)"
                    className="block w-full px-4 py-3 border border-white/20 rounded-xl bg-white/5 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                  />
                </div>

                <div className="flex items-center space-x-4">
                  <button className="btn-secondary flex items-center space-x-2">
                    <Image className="w-4 h-4" />
                    <span>Add Image</span>
                  </button>
                  <button className="btn-secondary flex items-center space-x-2">
                    <Mic className="w-4 h-4" />
                    <span>Add Audio</span>
                  </button>
                </div>
              </div>

              <div className="flex justify-end space-x-4 mt-8">
                <button
                  onClick={() => setShowNewQuestion(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitQuestion}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Post Question</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ForumPage;
