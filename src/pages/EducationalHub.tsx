import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter, 
  ChevronDown,
  Grid,
  List,
  TrendingUp
} from 'lucide-react';
import { adaptiveService, mockContent } from '../services/mockData';
import toast from 'react-hot-toast';

const EducationalHub: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [subjects, setSubjects] = useState<Array<{ subject: string; level: string; count: number }>>([]);
  const [learningProgress, setLearningProgress] = useState<any>(null);

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const types = ['All', 'Video', 'Article', 'Interactive', 'Quiz'];

  useEffect(() => {
    const loadData = () => {
      try {
        
        // Load content using adaptive service
        // Load subjects with adaptive levels
        const subjectsWithLevels = adaptiveService.getSubjectsWithLevels();
        setSubjects([{ subject: 'All', level: 'All', count: mockContent.length }, ...subjectsWithLevels]);

        // Load learning progress
        const progress = adaptiveService.getLearningProgress();
        setLearningProgress(progress);
        
      } catch (error) {
        console.error('Error loading content:', error);
        toast.error('Failed to load content');
      }
    };
    loadData();
  }, []);


  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Track search for adaptive learning
    if (query.trim()) {
      adaptiveService.trackSearch(query, selectedSubject !== 'All' ? selectedSubject : undefined);
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-4 font-display">
            Educational <span className="text-gradient">Hub</span>
          </h1>
          <p className="text-white/70 text-lg">
            Discover personalized learning content that adapts to your skill level
          </p>
        </motion.div>

        {/* Learning Progress */}
        {learningProgress && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="card p-6 mb-8"
          >
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-orangeBright-400" />
                  Your Learning Progress
                </h3>
              <span className="text-2xl font-bold text-gradient">{learningProgress.progressPercentage || 0}%</span>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-green-400">{learningProgress.beginnerSubjects || 0}</div>
                <div className="text-white/60">Beginner</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-400">{learningProgress.intermediateSubjects || 0}</div>
                <div className="text-white/60">Intermediate</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-red-400">{learningProgress.advancedSubjects || 0}</div>
                <div className="text-white/60">Advanced</div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for content..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="btn-secondary flex items-center space-x-2"
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>

              <div className="flex bg-white/10 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'grid' ? 'bg-orangeBright-500 text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'list' ? 'bg-orangeBright-500 text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Filter Options */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-6 pt-6 border-t border-white/20"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Subject Filter */}
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Subject</label>
                    <div className="relative">
                      <select
                        value={selectedSubject}
                        onChange={(e) => setSelectedSubject(e.target.value)}
                        className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        {subjects.map((subject) => (
                          <option key={subject.subject} value={subject.subject} className="bg-gray-800">
                            {subject.subject} {subject.level !== 'All' && `(${subject.level})`} ({subject.count})
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 w-4 h-4 pointer-events-none" />
                    </div>
                  </div>

                  {/* Level Filter */}
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Level</label>
                    <div className="relative">
                      <select
                        value={selectedLevel}
                        onChange={(e) => setSelectedLevel(e.target.value)}
                        className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        {levels.map((level) => (
                          <option key={level} value={level} className="bg-gray-800">
                            {level}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 w-4 h-4 pointer-events-none" />
                    </div>
                  </div>

                  {/* Type Filter */}
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Content Type</label>
                    <div className="relative">
                      <select
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        {types.map((type) => (
                          <option key={type} value={type} className="bg-gray-800">
                            {type}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 w-4 h-4 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </div>
  );
};

export default EducationalHub;
