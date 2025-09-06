// Mock authentication service
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
  level: string;
  points: number;
  interests: string[];
  location: string;
  bio: string;
  learningStats: {
    questionsAsked: number;
    answersGiven: number;
    coursesCompleted: number;
    hoursStudied: number;
  };
  badges: Array<{
    badgeId: {
      id: string;
      name: string;
      description: string;
      icon: string;
      color: string;
    };
    earnedAt: string;
  }>;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  interests?: string[];
  location?: string;
}

export interface AuthResponse {
  status: string;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

// Mock user data
const mockUser: User = {
  id: '1',
  firstName: 'Demo',
  lastName: 'User',
  email: 'demo@edconnect.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
  level: 'Intermediate',
  points: 1250,
  interests: ['Mathematics', 'Physics', 'Computer Science'],
  location: 'Global',
  bio: 'Passionate learner exploring the world of education',
  learningStats: {
    questionsAsked: 45,
    answersGiven: 32,
    coursesCompleted: 8,
    hoursStudied: 120
  },
  badges: [
    {
      badgeId: {
        id: '1',
        name: 'First Steps',
        description: 'Completed your first course',
        icon: '🎯',
        color: 'green'
      },
      earnedAt: '2024-01-15'
    },
    {
      badgeId: {
        id: '2',
        name: 'Helper',
        description: 'Helped 10 fellow learners',
        icon: '🤝',
        color: 'blue'
      },
      earnedAt: '2024-02-20'
    }
  ]
};

export const authService = {
  async login(data: LoginData): Promise<AuthResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock login validation
    if (data.email === 'demo@edconnect.com' && data.password === 'demo123') {
      const token = 'mock-jwt-token-' + Date.now();
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      return {
        status: 'success',
        message: 'Login successful',
        data: {
          user: mockUser,
          token
        }
      };
    } else {
      throw new Error('Invalid credentials');
    }
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock registration
    const newUser: User = {
      ...mockUser,
      id: Date.now().toString(),
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      interests: data.interests || [],
      location: data.location || 'Global'
    };
    
    const token = 'mock-jwt-token-' + Date.now();
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(newUser));
    
    return {
      status: 'success',
      message: 'Registration successful',
      data: {
        user: newUser,
        token
      }
    };
  },

  async getCurrentUser(): Promise<{ status: string; data: { user: User } }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const user = localStorage.getItem('user');
    if (user) {
      return {
        status: 'success',
        data: {
          user: JSON.parse(user)
        }
      };
    } else {
      throw new Error('User not found');
    }
  },

  async updateProfile(data: Partial<User>): Promise<{ status: string; data: { user: User } }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const currentUser = localStorage.getItem('user');
    if (currentUser) {
      const user = JSON.parse(currentUser);
      const updatedUser = { ...user, ...data };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      return {
        status: 'success',
        data: {
          user: updatedUser
        }
      };
    } else {
      throw new Error('User not found');
    }
  },

  async changePassword(data: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  }): Promise<{ status: string; message: string }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      status: 'success',
      message: 'Password changed successfully'
    };
  },

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }
};