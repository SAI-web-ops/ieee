import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  BookOpen, 
  MessageCircle, 
  Clock, 
  Target,
  Award,
  Calendar,
  Filter,
  Download,
  Eye,
  ThumbsUp,
  Star
} from 'lucide-react';

interface AnalyticsData {
  overview: {
    totalUsers: number;
    activeUsers: number;
    questionsAsked: number;
    answersGiven: number;
    coursesCompleted: number;
    averageSessionTime: string;
  };
  trends: {
    userGrowth: Array<{ month: string; users: number }>;
    engagement: Array<{ day: string; questions: number; answers: number }>;
    popularSubjects: Array<{ subject: string; count: number; percentage: number }>;
  };
  topPerformers: Array<{
    name: string;
    avatar: string;
    points: number;
    questionsAnswered: number;
    rating: number;
  }>;
  contentStats: {
    totalContent: number;
    mostViewed: Array<{ title: string; views: number; type: string }>;
    completionRates: Array<{ course: string; rate: number }>;
  };
}

const AnalyticsPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');
  const [selectedMetric, setSelectedMetric] = useState<'users' | 'engagement' | 'content'>('users');

  const analyticsData: AnalyticsData = {
    overview: {
      totalUsers: 0,
      activeUsers: 0,
      questionsAsked: 0,
      answersGiven: 0,
      coursesCompleted: 0,
      averageSessionTime: '0 min'
    },
    trends: {
      userGrowth: [],
      engagement: [],
      popularSubjects: []
    },
    topPerformers: [],
    contentStats: {
      totalContent: 0,
      mostViewed: [],
      completionRates: []
    }
  };

  const timeRanges = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: '1y', label: 'Last year' }
  ];

  const metrics = [
    { id: 'users', label: 'Users', icon: Users },
    { id: 'engagement', label: 'Engagement', icon: MessageCircle },
    { id: 'content', label: 'Content', icon: BookOpen }
  ];

  const getPercentageChange = (current: number, previous: number) => {
    return ((current - previous) / previous * 100).toFixed(1);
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
                Analytics <span className="text-gradient">Dashboard</span>
              </h1>
              <p className="text-white/70 text-lg">
                Track learning progress and community engagement
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as any)}
                className="px-4 py-2 border border-white/20 rounded-lg bg-white/5 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {timeRanges.map(range => (
                  <option key={range.value} value={range.value}>{range.label}</option>
                ))}
              </select>
              <button className="btn-secondary flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Overview Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orangeBright-500/20 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-orangeBright-400" />
              </div>
              <div className="flex items-center space-x-1 text-gray-400">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">0%</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{analyticsData.overview.totalUsers.toLocaleString()}</h3>
            <p className="text-white/70">Total Users</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-green-400" />
              </div>
              <div className="flex items-center space-x-1 text-gray-400">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">0%</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{analyticsData.overview.questionsAsked.toLocaleString()}</h3>
            <p className="text-white/70">Questions Asked</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-purple-400" />
              </div>
              <div className="flex items-center space-x-1 text-gray-400">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">0%</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{analyticsData.overview.coursesCompleted.toLocaleString()}</h3>
            <p className="text-white/70">Courses Completed</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-400" />
              </div>
              <div className="flex items-center space-x-1 text-gray-400">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">0%</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{analyticsData.overview.averageSessionTime}</h3>
            <p className="text-white/70">Avg Session Time</p>
          </div>
        </motion.div>

        {/* Metric Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card p-2 mb-8"
        >
          <div className="flex space-x-1">
            {metrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <button
                  key={metric.id}
                  onClick={() => setSelectedMetric(metric.id as any)}
                  className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg transition-all duration-300 ${
                    selectedMetric === metric.id
                      ? 'bg-white/20 text-white'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{metric.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Charts and Data */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* User Growth Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="card p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-6">User Growth</h3>
            <div className="h-64 bg-white/5 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="w-12 h-12 text-white/40 mx-auto mb-2" />
                <p className="text-white/60">User growth chart would be displayed here</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{analyticsData.overview.totalUsers.toLocaleString()}</div>
                <div className="text-white/60 text-sm">Total Users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{analyticsData.overview.activeUsers.toLocaleString()}</div>
                <div className="text-white/60 text-sm">Active Users</div>
              </div>
            </div>
          </motion.div>

          {/* Popular Subjects */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="card p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-6">Popular Subjects</h3>
            <div className="space-y-4">
              {analyticsData.trends.popularSubjects.map((subject, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-gradient-to-r from-orangeBright-500 to-accent-500 rounded-full"></div>
                    <span className="text-white font-medium">{subject.subject}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 bg-white/10 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full"
                        style={{ width: `${subject.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-white/70 text-sm w-12 text-right">{subject.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Top Performers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Top Contributors</h3>
            <button className="btn-secondary flex items-center space-x-2">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-white/70 py-3">Rank</th>
                  <th className="text-left text-white/70 py-3">Contributor</th>
                  <th className="text-left text-white/70 py-3">Points</th>
                  <th className="text-left text-white/70 py-3">Questions Answered</th>
                  <th className="text-left text-white/70 py-3">Rating</th>
                </tr>
              </thead>
              <tbody>
                {analyticsData.topPerformers.map((performer, index) => (
                  <tr key={index} className="border-b border-white/5">
                    <td className="py-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-white font-semibold">#{index + 1}</span>
                        {index < 3 && <Award className="w-4 h-4 text-yellow-400" />}
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-orangeBright-500 to-accent-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                          {performer.avatar}
                        </div>
                        <span className="text-white font-medium">{performer.name}</span>
                      </div>
                    </td>
                    <td className="py-4 text-white">{performer.points.toLocaleString()}</td>
                    <td className="py-4 text-white">{performer.questionsAnswered}</td>
                    <td className="py-4">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-white">{performer.rating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Content Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Most Viewed Content */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Most Viewed Content</h3>
            <div className="space-y-4">
              {analyticsData.contentStats.mostViewed.map((content, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-orangeBright-500/20 rounded-lg flex items-center justify-center">
                          <Eye className="w-4 h-4 text-orangeBright-400" />
                        </div>
                    <div>
                      <div className="text-white font-medium text-sm">{content.title}</div>
                      <div className="text-white/60 text-xs">{content.type}</div>
                    </div>
                  </div>
                  <div className="text-white font-semibold">{content.views.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Completion Rates */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Course Completion Rates</h3>
            <div className="space-y-4">
              {analyticsData.contentStats.completionRates.map((course, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-medium text-sm">{course.course}</span>
                    <span className="text-white/70 text-sm">{course.rate}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full"
                      style={{ width: `${course.rate}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
