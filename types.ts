
export enum PaymentMethod {
  MTN = 'MTN Mobile Money',
  ORANGE = 'Orange Money',
  CARD = 'Visa/Mastercard'
}

export interface Review {
  id: string;
  courseId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Course {
  id: string;
  title: string;
  category: string;
  price: number;
  image: string;
  description: string;
  instructor: string;
  lessons: number;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  rating?: number;
  reviewCount?: number;
  benefits?: string[];
  opportunities?: string[];
}

export interface EnrolledCourse extends Course {
  progress: number;
  enrolledDate: string;
  completed: boolean;
  paid?: boolean;
}

export interface Certificate {
  id: string;
  studentName: string;
  courseTitle: string;
  issueDate: string;
  verificationCode: string;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'purchase' | 'certificate';
  amount: number;
  date: string;
  description: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  xp: number;
  avatar: string;
  title: string;
}

export interface User {
  name: string;
  email: string;
  balance: number;
  title: string;
  bio: string;
  location: string;
  joinedDate: string;
  profileImage: string;
  coverImage: string;
  skills: string[];
  xp: number;
  rank: string;
  walletHistory: Transaction[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'quiz' | 'reading';
  content?: string;
  duration: string;
  description?: string;
  questions?: QuizQuestion[];
  xp?: number; // XP reward for completion
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface CourseContent {
  courseId: string;
  modules: Module[];
}
