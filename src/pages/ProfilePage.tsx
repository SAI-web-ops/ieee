import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Edit3, 
  Award, 
  BookOpen, 
  MessageCircle, 
  TrendingUp, 
  Settings, 
  Camera,
  Star,
  Target,
  Calendar,
  Globe,
  Mail,
  Phone,
  MapPin,
  Save,
  X
} from 'lucide-react';

interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  level: string;
  points: number;
  joinDate: string;
  location: string;
  bio: string;
  interests: string[];
  achievements: Array<{
    id: string;
    title: string;
    description: string;
    icon: string;
    earnedDate: string;
  }>;
  stats: {
    questionsAsked: number;
    answersGiven: number;
    coursesCompleted: number;
    hoursStudied: number;
  };
}

const ProfilePage: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'achievements' | 'activity' | 'settings'>('overview');

  const [profile, setProfile] = useState<UserProfile>({
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    avatar: 'SJ',
    level: 'Advanced Learner',
    points: 2450,
    joinDate: 'January 2024',
    location: 'New York, USA',
    bio: 'Passionate about learning and helping others. Love mathematics and computer science.',
    interests: ['Mathematics', 'Computer Science', 'Physics', 'Languages'],
    achievements: [
      {
        id: '1',
        title: 'First Question',
        description: 'Asked your first question in the forum',
        icon: 'MessageCircle',
        earnedDate: 'Jan 15, 2024'
      },
      {
        id: '2',
        title: 'Helpful Helper',
        description: 'Received 10 upvotes on your answers',
        icon: 'ThumbsUp',
        earnedDate: 'Feb 3, 2024'
      },
      {
        id: '3',
        title: 'Math Master',
        description: 'Completed 5 mathematics courses',
        icon: 'BookOpen',
        earnedDate: 'Feb 20, 2024'
      },
      {
        id: '4',
        title: 'Community Champion',
        description: 'Helped 50+ learners with their questions',
        icon: 'Award',
        earnedDate: 'Mar 10, 2024'
      }
    ],
    stats: {
      questionsAsked: 23,
      answersGiven: 47,
      coursesCompleted: 8,
      hoursStudied: 156
    }
  });

  const [editForm, setEditForm] = useState({
    name: profile.name,
    bio: profile.bio,
    location: profile.location,
    interests: profile.interests.join(', ')
  });

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'achievements', label: 'Achievements', icon: Award },
    { id: 'activity', label: 'Activity', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const handleSave = () => {
    setProfile(prev => ({
      ...prev,
      name: editForm.name,
      bio: editForm.bio,
      location: editForm.location,
      interests: editForm.interests.split(',').map(i => i.trim()).filter(i => i)
    }));
    setIsEditing(false);
  };

  const getLevelColor = (level: string) => {
    if (level.includes('Advanced')) return 'from-purple-500 to-pink-500';
    if (level.includes('Intermediate')) return 'from-blue-500 to-cyan-500';
    return 'from-green-500 to-emerald-500';
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-4 font-display">
            My <span className="text-gradient">Profile</span>
          </h1>
          <p className="text-white/70 text-lg">
            Manage your learning journey and achievements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="card p-6"
            >
              <div className="text-center">
                {/* Avatar */}
                <div className="relative inline-block mb-4">
                  <div className="w-24 h-24 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {profile.avatar}
                  </div>
                  {isEditing && (
                    <button className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors">
                      <Camera className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Profile Info */}
                {isEditing ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      className="w-full px-3 py-2 border border-white/20 rounded-lg bg-white/5 text-white text-center font-semibold focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <textarea
                      value={editForm.bio}
                      onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                      rows={3}
                      className="w-full px-3 py-2 border border-white/20 rounded-lg bg-white/5 text-white text-center resize-none focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <input
                      type="text"
                      value={editForm.location}
                      onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                      className="w-full px-3 py-2 border border-white/20 rounded-lg bg-white/5 text-white text-center focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <input
                      type="text"
                      value={editForm.interests}
                      onChange={(e) => setEditForm({ ...editForm, interests: e.target.value })}
                      placeholder="Interests (comma separated)"
                      className="w-full px-3 py-2 border border-white/20 rounded-lg bg-white/5 text-white text-center focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <div className="flex space-x-2">
                      <button
                        onClick={handleSave}
                        className="flex-1 btn-primary flex items-center justify-center space-x-2"
                      >
                        <Save className="w-4 h-4" />
                        <span>Save</span>
                      </button>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="flex-1 btn-secondary flex items-center justify-center space-x-2"
                      >
                        <X className="w-4 h-4" />
                        <span>Cancel</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-white mb-2">{profile.name}</h2>
                    <p className="text-white/70 mb-4">{profile.bio}</p>
                    <div className="flex items-center justify-center space-x-2 text-white/60 mb-4">
                      <MapPin className="w-4 h-4" />
                      <span>{profile.location}</span>
                    </div>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="btn-secondary flex items-center space-x-2 mx-auto"
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>Edit Profile</span>
                    </button>
                  </>
                )}

                {/* Level Badge */}
                <div className={`mt-6 inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r ${getLevelColor(profile.level)} rounded-full`}>
                  <Award className="w-4 h-4 text-white" />
                  <span className="text-white font-semibold">{profile.level}</span>
                </div>

                {/* Points */}
                <div className="mt-4 flex items-center justify-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="text-white font-semibold">{profile.points.toLocaleString()} points</span>
                </div>

                {/* Join Date */}
                <div className="mt-4 flex items-center justify-center space-x-2 text-white/60">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {profile.joinDate}</span>
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="card p-6 mt-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4">Learning Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-white font-medium">Questions Asked</div>
                      <div className="text-white/60 text-sm">In the community forum</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-white">{profile.stats.questionsAsked}</div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <div className="text-white font-medium">Answers Given</div>
                      <div className="text-white/60 text-sm">Helping other learners</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-white">{profile.stats.answersGiven}</div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <div className="text-white font-medium">Courses Completed</div>
                      <div className="text-white/60 text-sm">Educational content</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-white">{profile.stats.coursesCompleted}</div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                      <Target className="w-5 h-5 text-orange-400" />
                    </div>
                    <div>
                      <div className="text-white font-medium">Hours Studied</div>
                      <div className="text-white/60 text-sm">Total learning time</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-white">{profile.stats.hoursStudied}</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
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
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Tab Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Interests */}
                  <div className="card p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Interests</h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.interests.map((interest, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-orangeBright-500/20 text-orangeBright-300 rounded-full text-sm"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="card p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
                    <div className="space-y-4">
                      {[
                        { action: 'Asked a question about', topic: 'Python programming', time: '2 hours ago' },
                        { action: 'Answered a question about', topic: 'Algebra equations', time: '5 hours ago' },
                        { action: 'Completed course', topic: 'Introduction to Calculus', time: '1 day ago' },
                        { action: 'Earned achievement', topic: 'Math Master', time: '2 days ago' }
                      ].map((activity, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
                          <div className="w-2 h-2 bg-orangeBright-400 rounded-full"></div>
                          <div className="flex-1">
                            <span className="text-white">{activity.action} </span>
                            <span className="text-orangeBright-300 font-medium">{activity.topic}</span>
                          </div>
                          <span className="text-white/60 text-sm">{activity.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'achievements' && (
                <div className="card p-6">
                  <h3 className="text-lg font-semibold text-white mb-6">Achievements</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {profile.achievements.map((achievement) => (
                      <div key={achievement.id} className="p-4 bg-white/5 rounded-lg border border-white/10">
                        <div className="flex items-start space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                            <Award className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-white font-semibold mb-1">{achievement.title}</h4>
                            <p className="text-white/70 text-sm mb-2">{achievement.description}</p>
                            <span className="text-white/50 text-xs">Earned {achievement.earnedDate}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'activity' && (
                <div className="card p-6">
                  <h3 className="text-lg font-semibold text-white mb-6">Learning Activity</h3>
                  <div className="space-y-4">
                    {/* Activity Chart Placeholder */}
                    <div className="h-64 bg-white/5 rounded-lg flex items-center justify-center">
                      <p className="text-white/60">Activity chart would be displayed here</p>
                    </div>
                    
                    {/* Activity Timeline */}
                    <div className="space-y-3">
                      {[
                        { date: 'Today', activities: ['Asked 2 questions', 'Answered 1 question', 'Completed 1 lesson'] },
                        { date: 'Yesterday', activities: ['Answered 3 questions', 'Earned Math Master badge'] },
                        { date: 'This Week', activities: ['Completed Python course', 'Helped 5 learners', 'Studied 12 hours'] }
                      ].map((day, index) => (
                        <div key={index} className="p-4 bg-white/5 rounded-lg">
                          <h4 className="text-white font-semibold mb-2">{day.date}</h4>
                          <ul className="space-y-1">
                            {day.activities.map((activity, actIndex) => (
                              <li key={actIndex} className="text-white/70 text-sm flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-orangeBright-400 rounded-full"></div>
                                <span>{activity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="card p-6">
                  <h3 className="text-lg font-semibold text-white mb-6">Account Settings</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Email Address</label>
                      <div className="flex items-center space-x-3">
                        <input
                          type="email"
                          value={profile.email}
                          className="flex-1 px-3 py-2 border border-white/20 rounded-lg bg-white/5 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                          readOnly
                        />
                        <button className="btn-secondary">Change</button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Password</label>
                      <button className="btn-secondary">Change Password</button>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Language</label>
                      <select className="block w-full px-3 py-2 border border-white/20 rounded-lg bg-white/5 text-white focus:outline-none focus:ring-2 focus:ring-primary-500">
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                        <option value="de">German</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Notifications</label>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-white/70">Email notifications</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-white/70">Forum replies</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="rounded" />
                          <span className="text-white/70">Marketing emails</span>
                        </label>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/20">
                      <button className="btn-primary">Save Settings</button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
