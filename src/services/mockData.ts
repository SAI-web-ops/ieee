// Mock data with adaptive leveling functionality
export interface Content {
  id: string;
  title: string;
  description: string;
  subject: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  type: 'Video' | 'Article' | 'Interactive' | 'Quiz';
  duration: string;
  rating: number;
  thumbnail: string;
  isBookmarked: boolean;
  tags: string[];
  difficulty: number;
  views: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  searchHistory: string[];
  skillLevel: Record<string, 'Beginner' | 'Intermediate' | 'Advanced'>;
  preferences: {
    preferredTypes: string[];
    difficulty: 'adaptive' | 'fixed';
  };
}

// Mock content data
export const mockContent: Content[] = [];

// Mock user data
export const mockUser: User = {
  id: '1',
  name: 'Demo User',
  email: 'demo@edconnect.com',
  searchHistory: [],
  skillLevel: {},
  preferences: {
    preferredTypes: ['Video', 'Interactive'],
    difficulty: 'adaptive'
  }
};

// Adaptive leveling service
export class AdaptiveLevelingService {
  private user: User;
  private content: Content[];

  constructor(user: User, content: Content[]) {
    this.user = user;
    this.content = content;
  }

  // Track user search and update skill level
  trackSearch(searchTerm: string, subject?: string) {
    this.user.searchHistory.push(searchTerm);
    
    if (subject) {
      // Analyze search complexity and update skill level
      const complexity = this.analyzeSearchComplexity(searchTerm);
      this.updateSkillLevel(subject, complexity);
    }
  }

  // Analyze search complexity based on keywords
  private analyzeSearchComplexity(searchTerm: string): 'Beginner' | 'Intermediate' | 'Advanced' {
    const advancedKeywords = ['advanced', 'complex', 'quantum', 'calculus', 'organic', 'algorithm', 'optimization'];
    const intermediateKeywords = ['intermediate', 'fundamentals', 'basics', 'introduction', 'overview'];
    
    const lowerSearch = searchTerm.toLowerCase();
    
    if (advancedKeywords.some(keyword => lowerSearch.includes(keyword))) {
      return 'Advanced';
    } else if (intermediateKeywords.some(keyword => lowerSearch.includes(keyword))) {
      return 'Intermediate';
    }
    
    return 'Beginner';
  }

  // Update user skill level based on search patterns
  private updateSkillLevel(subject: string, complexity: 'Beginner' | 'Intermediate' | 'Advanced') {
    const currentLevel = this.user.skillLevel[subject] || 'Beginner';
    
    // Simple progression logic
    if (complexity === 'Advanced' && currentLevel === 'Intermediate') {
      this.user.skillLevel[subject] = 'Advanced';
    } else if (complexity === 'Intermediate' && currentLevel === 'Beginner') {
      this.user.skillLevel[subject] = 'Intermediate';
    }
  }

  // Get adaptive content recommendations
  getAdaptiveContent(searchTerm?: string, subject?: string): Content[] {
    let filteredContent = [...this.content];

    // If user has adaptive difficulty enabled
    if (this.user.preferences.difficulty === 'adaptive') {
      filteredContent = this.filterByAdaptiveLevel(filteredContent, subject);
    }

    // Filter by search term
    if (searchTerm) {
      this.trackSearch(searchTerm, subject);
      filteredContent = this.filterBySearchTerm(filteredContent, searchTerm);
    }

    // Sort by relevance and user preferences
    return this.sortByRelevance(filteredContent, searchTerm);
  }

  // Filter content based on adaptive skill level
  private filterByAdaptiveLevel(content: Content[], subject?: string): Content[] {
    if (!subject) return content;

    const userSkillLevel = this.user.skillLevel[subject] || 'Beginner';
    
    return content.filter(item => {
      if (item.subject !== subject) return true;
      
      // Show content at user's level and one level above
      const levels = ['Beginner', 'Intermediate', 'Advanced'];
      const userLevelIndex = levels.indexOf(userSkillLevel);
      const itemLevelIndex = levels.indexOf(item.level);
      
      return itemLevelIndex <= userLevelIndex + 1;
    });
  }

  // Filter content by search term
  private filterBySearchTerm(content: Content[], searchTerm: string): Content[] {
    const lowerSearch = searchTerm.toLowerCase();
    
    return content.filter(item => 
      item.title.toLowerCase().includes(lowerSearch) ||
      item.description.toLowerCase().includes(lowerSearch) ||
      item.tags.some(tag => tag.toLowerCase().includes(lowerSearch)) ||
      item.subject.toLowerCase().includes(lowerSearch)
    );
  }

  // Sort content by relevance
  private sortByRelevance(content: Content[], searchTerm?: string): Content[] {
    return content.sort((a, b) => {
      // Prioritize user's preferred content types
      const aTypeMatch = this.user.preferences.preferredTypes.includes(a.type) ? 1 : 0;
      const bTypeMatch = this.user.preferences.preferredTypes.includes(b.type) ? 1 : 0;
      
      // Prioritize higher rated content
      const ratingDiff = b.rating - a.rating;
      
      // Prioritize more viewed content
      const viewsDiff = b.views - a.views;
      
      return (bTypeMatch - aTypeMatch) * 10 + ratingDiff + viewsDiff * 0.1;
    });
  }

  // Get subjects with user's current skill levels
  getSubjectsWithLevels(): Array<{ subject: string; level: string; count: number }> {
    const subjects = [...new Set(this.content.map(item => item.subject))];
    
    return subjects.map(subject => ({
      subject,
      level: this.user.skillLevel[subject] || 'Beginner',
      count: this.content.filter(item => item.subject === subject).length
    }));
  }

  // Get user's learning progress
  getLearningProgress() {
    const totalSubjects = Object.keys(this.user.skillLevel).length;
    const advancedSubjects = Object.values(this.user.skillLevel).filter(level => level === 'Advanced').length;
    const intermediateSubjects = Object.values(this.user.skillLevel).filter(level => level === 'Intermediate').length;
    
    return {
      totalSubjects,
      advancedSubjects,
      intermediateSubjects,
      beginnerSubjects: totalSubjects - advancedSubjects - intermediateSubjects,
      progressPercentage: Math.round(((advancedSubjects * 3 + intermediateSubjects * 2 + (totalSubjects - advancedSubjects - intermediateSubjects)) / (totalSubjects * 3)) * 100)
    };
  }
}

// Export singleton instance
export const adaptiveService = new AdaptiveLevelingService(mockUser, mockContent);
