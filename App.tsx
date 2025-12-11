
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  LayoutGrid, Search, Award, PlayCircle, CheckCircle, 
  BarChart3, LogOut, Users, Globe, MapPin, Calendar, Edit, Share2, Medal,
  ChevronRight, ChevronLeft, FileText, CheckSquare, Lock, Menu, X, PartyPopper,
  Trophy, Wallet, CreditCard, ArrowUpRight, ArrowDownLeft, History, Crown, Shield,
  ChevronDown, ChevronUp, XCircle, Check, Clock
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CourseCard } from './components/CourseCard';
import { PaymentModal } from './components/PaymentModal';
import { ChatBot } from './components/ChatBot';
import { CertificateView } from './components/CertificateView';
import { CourseDetailModal } from './components/CourseDetailModal';
import { CATEGORIES, COURSES, COURSE_CONTENTS, GENERIC_COURSE_CONTENT, MOCK_TRANSACTIONS, LEADERBOARD_DATA } from './constants';
import { Course, EnrolledCourse, Certificate, User, CourseContent, Module, Lesson, Review, LeaderboardEntry } from './types';

// --- Styles for Animations ---
const styleTag = `
  @keyframes fade-in-up {
    0% { opacity: 0; transform: translateY(10px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
  @keyframes confetti {
    0% { transform: scale(0.8); opacity: 0; }
    50% { transform: scale(1.1); opacity: 1; }
    100% { transform: scale(1); opacity: 1; }
  }
  .animate-fade-in-up {
    animation: fade-in-up 0.4s ease-out forwards;
  }
  .animate-shake {
    animation: shake 0.3s ease-in-out;
  }
  .animate-pop {
    animation: confetti 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
  }
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;

const Confetti: React.FC<{ active: boolean }> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: any[] = [];
    // Updated colors to Green, Yellow, Gold, White
    const colors = ['#16a34a', '#22c55e', '#fbbf24', '#facc15', '#ffffff'];

    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        size: Math.random() * 10 + 5,
        speedY: Math.random() * 3 + 2,
        speedX: Math.random() * 2 - 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360
      });
    }

    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += 2;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
        ctx.restore();
        if (p.y > canvas.height) p.y = -20;
      });
      animationId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationId);
  }, [active]);

  if (!active) return null;
  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[60]" />;
};

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProfileTab, setActiveProfileTab] = useState<'overview' | 'wallet' | 'settings'>('overview');
  
  const [user, setUser] = useState<User>({ 
    name: 'Emmanuel Barclay', 
    email: 'student@maneply.lib', 
    balance: 50,
    title: 'Aspiring Full-Stack Developer',
    location: 'Monrovia, Liberia',
    joinedDate: 'January 2024',
    bio: 'Passionate about technology and solving problems through code. Currently mastering React and Cloud Computing on Maneply.',
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    coverImage: 'https://images.unsplash.com/photo-1501854140884-074cf2b2c3af?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80', // Changed to Nature/Green theme
    skills: ['React', 'JavaScript', 'Graphic Design', 'Digital Marketing'],
    xp: 9800,
    rank: 'Silver Scholar',
    walletHistory: MOCK_TRANSACTIONS
  });
  
  const [reviews, setReviews] = useState<Review[]>([
    { id: 'r1', courseId: 'dev-react-1', userName: 'Sarah Jenkins', rating: 5, comment: 'The best React course I have taken! The hooks section was a game changer.', date: '2024-02-10' },
    { id: 'r2', courseId: 'dev-react-1', userName: 'Mike T.', rating: 4, comment: 'Great content, but needs more examples on Redux.', date: '2024-01-15' }
  ]);

  const [enrolledCourses, setEnrolledCourses] = useState<EnrolledCourse[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [activeCourse, setActiveCourse] = useState<EnrolledCourse | null>(null);
  const [paymentCourse, setPaymentCourse] = useState<Course | null>(null);
  const [courseToView, setCourseToView] = useState<Course | null>(null);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [showMobileSyllabus, setShowMobileSyllabus] = useState(false);
  // New state for collapsible syllabus
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});

  // Sync syllabus expansion when module changes
  useEffect(() => {
    if (currentView === 'classroom' && activeCourse) {
      const content = COURSE_CONTENTS[activeCourse.id] || GENERIC_COURSE_CONTENT;
      if (content && content.modules && content.modules[currentModuleIndex]) {
        const currentModuleId = content.modules[currentModuleIndex].id;
        setExpandedModules(prev => ({...prev, [currentModuleId]: true}));
      }
    }
  }, [currentView, activeCourse, currentModuleIndex]);

  const displayedCourses = useMemo(() => {
    let filtered = COURSES;
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(c => c.category === selectedCategory);
    }
    if (searchQuery) {
      filtered = filtered.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    return filtered;
  }, [selectedCategory, searchQuery]);

  const handleEnrollClick = (course: Course) => {
    setCourseToView(null);
    if (enrolledCourses.find(c => c.id === course.id)) {
      handleContinueCourse(course.id);
      return;
    }
    const newEnrolled: EnrolledCourse = {
      ...course, progress: 0, enrolledDate: new Date().toLocaleDateString(), completed: false, paid: false 
    };
    setEnrolledCourses([...enrolledCourses, newEnrolled]);
    setActiveCourse(newEnrolled);
    setCurrentModuleIndex(0); setCurrentLessonIndex(0); setQuizAnswers({}); setQuizScore(null);
    setCurrentView('classroom');
  };
  
  const handleMoreInfoClick = (course: Course) => setCourseToView(course);

  const handleAddReview = (courseId: string, rating: number, comment: string) => {
    const newReview: Review = { id: `r${Date.now()}`, courseId, userName: user.name, rating, comment, date: new Date().toISOString().split('T')[0] };
    setReviews([newReview, ...reviews]);
  };

  const handlePaymentSuccess = (course: Course) => {
    const updatedCourses = enrolledCourses.map(c => c.id === course.id ? { ...c, paid: true } : c);
    setEnrolledCourses(updatedCourses);
    setPaymentCourse(null);
    setShowCompletionModal(false);
    // Deduct balance logic simulated
    setUser(prev => ({...prev, balance: prev.balance - course.price, walletHistory: [{
      id: `tx-${Date.now()}`, type: 'purchase', amount: -course.price, date: new Date().toLocaleDateString(), description: `Course: ${course.title}`, status: 'completed'
    }, ...prev.walletHistory]}));

    const targetCourse = updatedCourses.find(c => c.id === course.id);
    if (targetCourse) generateCertificate(targetCourse);
  };

  const handleContinueCourse = (courseId: string) => {
    const course = enrolledCourses.find(c => c.id === courseId);
    if (course) {
      setActiveCourse(course); setCurrentModuleIndex(0); setCurrentLessonIndex(0); setQuizAnswers({}); setQuizScore(null); setShowMobileSyllabus(false); setCurrentView('classroom');
    }
  };

  const generateCertificate = (course: EnrolledCourse) => {
    const newCert: Certificate = {
      id: `CERT-${Date.now()}`, studentName: user.name, courseTitle: course.title, issueDate: new Date().toLocaleDateString(),
      verificationCode: `MELH-LIB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
    };
    setCertificates([...certificates, newCert]);
    setActiveCourse(null); setCurrentView('certificate');
  };

  const handleFinishCourse = () => {
    if (!activeCourse) return;
    const updatedCourses = enrolledCourses.map(c => c.id === activeCourse.id ? { ...c, progress: 100, completed: true } : c);
    setEnrolledCourses(updatedCourses);
    // Award Completion XP
    setUser(prev => ({ ...prev, xp: prev.xp + 500 })); 
    setShowConfetti(true); setShowCompletionModal(true);
    setTimeout(() => setShowConfetti(false), 5000);
  };

  const handleClaimCertificate = () => {
    if (!activeCourse) return;
    const currentCourseState = enrolledCourses.find(c => c.id === activeCourse.id);
    if (currentCourseState && currentCourseState.paid) {
      setShowCompletionModal(false); generateCertificate(currentCourseState);
    } else {
      setShowCompletionModal(false); setPaymentCourse(activeCourse);
    }
  };

  const addXP = (amount: number) => setUser(prev => ({...prev, xp: prev.xp + amount}));

  const handleTopUp = () => {
    // Simulation
    const amount = 50;
    setUser(prev => ({...prev, balance: prev.balance + amount, walletHistory: [{
      id: `tx-${Date.now()}`, type: 'deposit', amount: amount, date: new Date().toLocaleDateString(), description: 'Top up via Simulation', status: 'completed'
    }, ...prev.walletHistory]}));
    alert(`Successfully topped up $${amount}!`);
  };

  // --- Renderers ---
  const renderLeaderboard = () => {
    const sorted = [...LEADERBOARD_DATA].sort((a, b) => b.xp - a.xp);
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 min-h-screen">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-brand-900 mb-2">Leaderboard</h2>
          <p className="text-gray-500">Top learners this week based on XP</p>
        </div>

        {/* Podium */}
        <div className="flex justify-center items-end gap-4 mb-16">
          {[1, 0, 2].map((idx) => {
            const entry = sorted[idx];
            if(!entry) return null;
            return (
              <div key={entry.name} className={`flex flex-col items-center ${idx === 0 ? '-mt-10' : ''}`}>
                <div className="relative mb-4">
                   <img src={entry.avatar} className={`rounded-full border-4 object-cover ${idx === 0 ? 'w-32 h-32 border-yellow-400 shadow-yellow-200' : 'w-24 h-24 border-gray-200'} shadow-xl`} alt={entry.name} />
                   {idx === 0 && <Crown className="absolute -top-8 left-1/2 -translate-x-1/2 text-yellow-500 fill-yellow-500" size={40} />}
                   <div className={`absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold shadow-lg ${idx === 0 ? 'bg-yellow-500' : idx === 1 ? 'bg-gray-400' : 'bg-orange-700'}`}>
                     {entry.rank}
                   </div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-lg text-gray-900">{entry.name}</div>
                  <div className="text-brand-600 font-bold">{entry.xp.toLocaleString()} XP</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wide mt-1">{entry.title}</div>
                </div>
                <div className={`w-24 mt-4 rounded-t-lg ${idx === 0 ? 'h-32 bg-yellow-100' : idx === 1 ? 'h-24 bg-gray-100' : 'h-16 bg-orange-50'}`}></div>
              </div>
            );
          })}
        </div>

        {/* List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {sorted.slice(3).map((entry) => (
            <div key={entry.name} className="flex items-center justify-between p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="font-bold text-gray-400 w-8 text-center">{entry.rank}</div>
                <img src={entry.avatar} className="w-12 h-12 rounded-full object-cover" alt={entry.name} />
                <div>
                  <div className="font-bold text-gray-900">{entry.name}</div>
                  <div className="text-xs text-gray-500">{entry.title}</div>
                </div>
              </div>
              <div className="font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
                {entry.xp.toLocaleString()} XP
              </div>
            </div>
          ))}
          {/* User Entry */}
          <div className="bg-brand-900 text-white p-4 flex items-center justify-between">
             <div className="flex items-center gap-4">
                <div className="font-bold text-brand-200 w-8 text-center">24</div>
                <img src={user.profileImage} className="w-12 h-12 rounded-full object-cover border-2 border-white/20" alt={user.name} />
                <div>
                  <div className="font-bold">You ({user.name})</div>
                  <div className="text-xs text-brand-200">{user.title}</div>
                </div>
              </div>
              <div className="font-bold text-accent-gold">
                {user.xp.toLocaleString()} XP
              </div>
          </div>
        </div>
      </div>
    );
  };

  const renderProfile = () => (
      <div className="min-h-screen bg-gray-50 pb-12">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200 pb-0">
          <div className="h-48 w-full relative bg-gray-800">
            <img src={user.coverImage} alt="Cover" className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          </div>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative -mt-16 mb-4 flex flex-col md:flex-row items-end gap-6">
              <img src={user.profileImage} alt={user.name} className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover bg-white" />
              <div className="flex-1 mb-2">
                <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                <p className="text-brand-600 font-medium">{user.title}</p>
                <div className="flex gap-4 mt-2 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><MapPin size={14} /> {user.location}</span>
                  <span className="flex items-center gap-1"><Calendar size={14} /> Joined {user.joinedDate}</span>
                </div>
              </div>
              <div className="mb-4 flex gap-3">
                <div className="bg-brand-50 text-brand-700 px-4 py-2 rounded-lg font-bold text-sm flex flex-col items-center">
                   <span className="text-xs uppercase tracking-wider text-brand-400">Rank</span>
                   {user.rank}
                </div>
                <div className="bg-yellow-50 text-yellow-700 px-4 py-2 rounded-lg font-bold text-sm flex flex-col items-center">
                   <span className="text-xs uppercase tracking-wider text-yellow-500">XP</span>
                   {user.xp.toLocaleString()}
                </div>
              </div>
            </div>
            
            {/* Tabs */}
            <div className="flex gap-8 border-t border-gray-100 pt-1">
              {['overview', 'wallet', 'settings'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveProfileTab(tab as any)}
                  className={`pb-4 pt-4 text-sm font-bold uppercase tracking-wide border-b-2 transition-colors ${
                    activeProfileTab === tab 
                    ? 'border-brand-600 text-brand-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          {/* OVERVIEW TAB */}
          {activeProfileTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4 space-y-6">
                 <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="font-bold text-gray-800 mb-4">About Me</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{user.bio}</p>
                    <div className="flex flex-wrap gap-2">
                      {user.skills.map(s => <span key={s} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">{s}</span>)}
                    </div>
                 </div>
                 <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                   <h3 className="font-bold text-gray-800 mb-4">Certificates</h3>
                   {certificates.length === 0 ? (
                     <p className="text-sm text-gray-400 italic">No certificates yet.</p>
                   ) : (
                     <div className="space-y-2">
                       {certificates.map(cert => (
                         <div key={cert.id} className="flex items-center gap-2 p-2 bg-yellow-50 rounded border border-yellow-100 text-yellow-800 text-sm">
                           <Award size={16} />
                           <span className="truncate flex-1">{cert.courseTitle}</span>
                         </div>
                       ))}
                     </div>
                   )}
                 </div>
              </div>
              <div className="lg:col-span-8">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Enrolled Courses</h3>
                <div className="space-y-4">
                  {enrolledCourses.length === 0 ? (
                     <div className="text-center py-12 bg-white rounded-xl border border-gray-200 border-dashed">
                        <p className="text-gray-500 mb-4">You haven't started any courses yet.</p>
                        <button onClick={() => setCurrentView('courses')} className="bg-brand-600 text-white px-4 py-2 rounded-lg">Browse Catalog</button>
                     </div>
                  ) : (
                     enrolledCourses.map(course => (
                       <div key={course.id} className="bg-white p-4 rounded-xl border border-gray-100 flex flex-col sm:flex-row gap-4 hover:shadow-md transition-shadow">
                          <img src={course.image} className="w-full sm:w-32 h-24 object-cover rounded-lg" />
                          <div className="flex-1">
                             <div className="flex justify-between mb-2">
                               <h4 className="font-bold text-gray-900">{course.title}</h4>
                               <span className={`text-xs font-bold px-2 py-1 rounded ${course.completed ? 'bg-green-100 text-green-700' : 'bg-brand-50 text-brand-700'}`}>
                                 {course.completed ? 'Completed' : 'In Progress'}
                               </span>
                             </div>
                             <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
                               <div className="bg-brand-500 h-2 rounded-full" style={{ width: `${course.progress}%` }}></div>
                             </div>
                             <div className="flex justify-between items-center">
                               <span className="text-xs text-gray-500">{course.progress}% Complete</span>
                               <button onClick={() => handleContinueCourse(course.id)} className="text-sm font-bold text-brand-600 hover:underline">
                                 {course.completed ? 'Review Course' : 'Continue Learning'}
                               </button>
                             </div>
                          </div>
                       </div>
                     ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* WALLET TAB */}
          {activeProfileTab === 'wallet' && (
             <div className="max-w-3xl mx-auto">
                {/* Balance Card */}
                <div className="bg-gradient-to-r from-brand-900 to-brand-700 rounded-2xl p-8 text-white shadow-xl mb-8 relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-8 opacity-10"><Wallet size={120} /></div>
                   <div className="relative z-10">
                      <div className="text-brand-200 font-medium mb-1">Total Balance</div>
                      <div className="text-5xl font-bold mb-8">${user.balance.toFixed(2)}</div>
                      <div className="flex gap-4">
                         <button onClick={handleTopUp} className="bg-white text-brand-900 px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 hover:bg-gray-100 transition-colors">
                            <ArrowDownLeft size={18} /> Top Up
                         </button>
                         <button className="bg-brand-800 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 border border-brand-600 hover:bg-brand-700 transition-colors">
                            <ArrowUpRight size={18} /> Transfer
                         </button>
                      </div>
                   </div>
                </div>

                {/* Transactions */}
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><History size={20} /> Transaction History</h3>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                   {user.walletHistory.map((tx, idx) => (
                      <div key={tx.id} className={`p-4 flex items-center justify-between ${idx !== user.walletHistory.length -1 ? 'border-b border-gray-50' : ''}`}>
                         <div className="flex items-center gap-4">
                            <div className={`p-2 rounded-full ${tx.type === 'deposit' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                               {tx.type === 'deposit' ? <ArrowDownLeft size={20} /> : <CreditCard size={20} />}
                            </div>
                            <div>
                               <div className="font-bold text-gray-900">{tx.description}</div>
                               <div className="text-xs text-gray-500">{tx.date} • {tx.status}</div>
                            </div>
                         </div>
                         <div className={`font-bold ${tx.amount > 0 ? 'text-green-600' : 'text-gray-900'}`}>
                            {tx.amount > 0 ? '+' : ''}{tx.amount.toFixed(2)}
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          )}

          {/* SETTINGS TAB */}
          {activeProfileTab === 'settings' && (
            <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
               <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Edit size={24} className="text-gray-500" />
               </div>
               <h3 className="font-bold text-gray-900 text-lg">Profile Settings</h3>
               <p className="text-gray-500 mb-6">Manage your account details and preferences.</p>
               <div className="space-y-4 text-left">
                 <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                    <input type="text" value={user.name} disabled className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-500 cursor-not-allowed" />
                 </div>
                 <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
                    <input type="email" value={user.email} disabled className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-500 cursor-not-allowed" />
                 </div>
                 <button className="w-full bg-brand-600 text-white py-3 rounded-lg font-bold hover:bg-brand-700 mt-4">Save Changes</button>
               </div>
            </div>
          )}

        </div>
      </div>
  );

  const renderHome = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-brand-900 to-brand-800 text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/3 -translate-y-1/3">
           <Globe size={400} />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Learn Practical IT Skills from <span className="text-accent-gold">Liberia's Best.</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Start learning for free today. Master Coding, Design, and Marketing. Pay only when you want your certificate.
            </p>
            <div className="flex gap-4">
              <button onClick={() => setCurrentView('courses')} className="bg-accent-gold text-brand-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 transition-colors">
                Start For Free
              </button>
              <button onClick={() => setCurrentView('profile')} className="bg-white/10 backdrop-blur border border-white/30 px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-colors">
                My Profile
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white py-12 shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div><div className="text-3xl font-bold text-brand-600">5,000+</div><div className="text-gray-500 text-sm uppercase tracking-wide">Students</div></div>
          <div><div className="text-3xl font-bold text-brand-600">50+</div><div className="text-gray-500 text-sm uppercase tracking-wide">Instructors</div></div>
          <div><div className="text-3xl font-bold text-brand-600">200+</div><div className="text-gray-500 text-sm uppercase tracking-wide">Courses</div></div>
          <div><div className="text-3xl font-bold text-brand-600">24/7</div><div className="text-gray-500 text-sm uppercase tracking-wide">AI Support</div></div>
        </div>
      </div>
    </div>
  );

  const renderCourses = () => (
    <div className="max-w-7xl mx-auto px-4 py-12 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h2 className="text-3xl font-bold text-gray-900">Explore Courses</h2>
        <div className="relative w-full md:w-96">
          <input type="text" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-brand-500 outline-none" />
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        </div>
      </div>
      <div className="flex overflow-x-auto gap-2 mb-8 pb-2 w-full no-scrollbar">
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === cat ? 'bg-brand-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}>{cat}</button>
        ))}
      </div>
      {displayedCourses.length === 0 ? (
        <div className="text-center py-20 text-gray-500">No courses found matching your search.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedCourses.map(course => (
            <CourseCard key={course.id} course={course} onEnroll={handleEnrollClick} onMoreInfo={handleMoreInfoClick} isEnrolled={!!enrolledCourses.find(c => c.id === course.id)} onContinue={handleContinueCourse} />
          ))}
        </div>
      )}
    </div>
  );

  const renderClassroom = () => {
    if (!activeCourse) return null;
    const content = COURSE_CONTENTS[activeCourse.id] || GENERIC_COURSE_CONTENT;
    const currentModule = content.modules[currentModuleIndex];
    const currentLesson = currentModule.lessons[currentLessonIndex];
    const isLastLessonOfModule = currentLessonIndex === currentModule.lessons.length - 1;
    const isLastModule = currentModuleIndex === content.modules.length - 1;
    const isLastLessonOfCourse = isLastLessonOfModule && isLastModule;

    const handleNext = () => {
      if(currentLesson.xp) addXP(currentLesson.xp); // XP Logic
      setQuizAnswers({}); setQuizScore(null);
      if (isLastLessonOfModule) {
        if (isLastModule) { handleFinishCourse(); } else { setCurrentModuleIndex(prev => prev + 1); setCurrentLessonIndex(0); }
      } else { setCurrentLessonIndex(prev => prev + 1); }
    };
    const handlePrev = () => {
      setQuizAnswers({}); setQuizScore(null);
      if (currentLessonIndex > 0) { setCurrentLessonIndex(prev => prev - 1); } 
      else if (currentModuleIndex > 0) { 
        const prevModule = content.modules[currentModuleIndex - 1]; setCurrentModuleIndex(prev => prev - 1); setCurrentLessonIndex(prevModule.lessons.length - 1); 
      }
    };

    const toggleModule = (modId: string) => {
      setExpandedModules(prev => ({...prev, [modId]: !prev[modId]}));
    };

    return (
      <div className="min-h-screen bg-gray-900 flex flex-col lg:flex-row relative">
        <style>{styleTag}</style>
        <div className="flex-1 flex flex-col h-screen overflow-hidden">
           <div className="bg-gray-800 text-white p-4 flex justify-between items-center border-b border-gray-700 z-20 shadow-sm">
             <button onClick={() => setCurrentView('dashboard')} className="text-gray-300 hover:text-white flex items-center gap-2 transition-colors text-sm font-medium"><ChevronLeft size={18} /> Back to Dashboard</button>
             <h2 className="font-bold truncate max-w-[200px] md:max-w-md text-center">{activeCourse.title}</h2>
             <button onClick={() => setShowMobileSyllabus(!showMobileSyllabus)} className="lg:hidden p-2 bg-gray-700 rounded-full text-white hover:bg-gray-600 transition-colors">{showMobileSyllabus ? <X size={20} /> : <Menu size={20} />}</button>
             <div className="hidden lg:block w-24"></div>
           </div>
           
           {/* Main Content Area */}
           <div className="flex-1 bg-black flex flex-col relative overflow-y-auto">
              <div key={currentLesson.id} className="flex-1 flex flex-col animate-fade-in-up h-full">
                {currentLesson.type === 'video' && (
                  <div className="w-full h-full flex flex-col">
                    <div className="w-full bg-black relative shadow-xl" style={{ paddingTop: '56.25%' }}>
                       <iframe className="absolute top-0 left-0 w-full h-full" src={currentLesson.content} title={currentLesson.title} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                    </div>
                    <div className="p-8 bg-gray-900 text-white flex-1">
                       <h3 className="text-2xl font-bold mb-3 text-brand-400">{currentLesson.title}</h3>
                       <p className="text-gray-300 leading-relaxed text-lg">{currentLesson.description}</p>
                       {currentLesson.xp && <div className="mt-6 inline-flex items-center gap-2 bg-yellow-900/30 text-yellow-400 px-4 py-1.5 rounded-full text-sm font-bold border border-yellow-700/50"><Trophy size={14} /> +{currentLesson.xp} XP</div>}
                    </div>
                  </div>
                )}
                {currentLesson.type === 'reading' && (
                  <div className="flex-1 bg-gray-900 overflow-y-auto">
                    <div className="max-w-4xl mx-auto p-8 md:p-12">
                      <div className="mb-8 flex items-center gap-3">
                         <div className="p-3 bg-brand-900/50 text-brand-300 rounded-xl border border-brand-800/50 shadow-sm">
                           <FileText size={28} />
                         </div>
                         <div>
                           <h3 className="text-3xl font-bold text-white mb-1">{currentLesson.title}</h3>
                           <span className="text-gray-400 text-sm flex items-center gap-1"><Clock size={14}/> {currentLesson.duration} read</span>
                         </div>
                      </div>
                      
                      <div className="prose prose-invert prose-lg max-w-none text-gray-300 leading-loose">
                          {currentLesson.content?.split('\n').map((paragraph, idx) => {
                             if(!paragraph.trim()) return <br key={idx} />;
                             // Simple header detection (lines ending with :)
                             if(paragraph.trim().endsWith(':')) return <h4 key={idx} className="text-brand-200 font-bold text-xl mt-8 mb-4">{paragraph}</h4>;
                             return <p key={idx} className="mb-6">{paragraph}</p>;
                          })}
                      </div>

                      <div className="mt-12 pt-8 border-t border-gray-800 flex justify-end">
                         <button onClick={handleNext} className="flex items-center gap-2 text-brand-400 hover:text-brand-300 font-bold transition-colors">
                           <CheckCircle size={20} /> Mark as Read & Continue
                         </button>
                      </div>
                    </div>
                  </div>
                )}
                {currentLesson.type === 'quiz' && (
                  <div className="p-8 w-full max-w-3xl mx-auto text-white flex flex-col justify-center min-h-full">
                     <div className="text-center mb-10">
                        <div className="w-20 h-20 bg-brand-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-brand-900/50"><CheckSquare size={36} /></div>
                        <h3 className="text-3xl font-bold mb-2">{currentLesson.title}</h3>
                        <p className="text-gray-400">Score 70% to pass.</p>
                     </div>
                     {quizScore === null ? (
                       <div className="space-y-8">
                         {currentLesson.questions?.map((q) => (
                           <div key={q.id} className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700 hover:border-gray-600 transition-colors">
                             <p className="font-bold text-xl mb-6">{q.id}. {q.question}</p>
                             <div className="space-y-3">
                               {q.options.map((opt, idx) => (
                                 <button key={idx} onClick={() => setQuizAnswers(prev => ({ ...prev, [q.id]: idx }))} className={`w-full text-left p-4 rounded-xl border-2 transition-all text-base font-medium ${quizAnswers[q.id] === idx ? 'bg-brand-600 border-brand-500 text-white shadow-lg' : 'bg-gray-700/50 border-transparent hover:bg-gray-700 text-gray-200'}`}>{opt}</button>
                               ))}
                             </div>
                           </div>
                         ))}
                         <button onClick={() => {
                             let correct = 0; currentLesson.questions?.forEach(q => { if(quizAnswers[q.id] === q.correctAnswer) correct++; });
                             setQuizScore(Math.round((correct / (currentLesson.questions?.length || 1)) * 100));
                           }} disabled={Object.keys(quizAnswers).length !== currentLesson.questions?.length} className="w-full bg-brand-500 text-white py-5 rounded-2xl font-bold text-xl hover:bg-brand-600 disabled:opacity-50 transition-all shadow-xl">Submit Answers</button>
                       </div>
                     ) : (
                       <div className="space-y-8 animate-fade-in-up">
                          <div className={`text-center bg-gray-800/80 p-10 rounded-3xl border ${quizScore >= 70 ? 'border-green-500/30' : 'border-red-500/30'} ${quizScore < 70 ? 'animate-shake' : 'animate-pop'}`}>
                              <div className={`text-6xl font-black mb-4 ${quizScore >= 70 ? 'text-green-400' : 'text-red-400'}`}>{quizScore}%</div>
                              <p className="text-xl text-gray-300 mb-6">{quizScore >= 70 ? "Excellent work! You passed." : "Keep trying. You need 70% to pass."}</p>
                              {quizScore >= 70 ? <button onClick={handleNext} className="bg-white text-gray-900 px-10 py-4 rounded-full font-bold hover:bg-gray-200 transition-transform hover:scale-105">Continue Lesson</button> : <button onClick={() => { setQuizScore(null); setQuizAnswers({}); }} className="bg-gray-700 text-white px-10 py-4 rounded-full font-bold hover:bg-gray-600 transition-transform hover:scale-105">Retry Quiz</button>}
                          </div>
                          
                          {/* Quiz Detailed Feedback */}
                          <div className="space-y-4">
                             <h4 className="text-xl font-bold text-gray-300 mb-4">Review Your Answers</h4>
                             {currentLesson.questions?.map((q) => {
                               const userAnswer = quizAnswers[q.id];
                               const isCorrect = userAnswer === q.correctAnswer;
                               return (
                                 <div key={q.id} className={`p-6 rounded-xl border ${isCorrect ? 'bg-green-900/10 border-green-800' : 'bg-red-900/10 border-red-800'}`}>
                                    <div className="flex items-start gap-3 mb-3">
                                       {isCorrect ? <CheckCircle className="text-green-500 shrink-0 mt-1" size={20} /> : <XCircle className="text-red-500 shrink-0 mt-1" size={20} />}
                                       <p className="font-bold text-lg">{q.question}</p>
                                    </div>
                                    <div className="pl-8 space-y-2">
                                       <div className={`text-sm p-2 rounded ${isCorrect ? 'text-green-300 bg-green-900/30' : 'text-red-300 bg-red-900/30'}`}>
                                          Your Answer: {q.options[userAnswer]}
                                       </div>
                                       {!isCorrect && (
                                          <div className="text-sm p-2 rounded text-green-300 bg-green-900/30 flex items-center gap-2">
                                             Correct Answer: {q.options[q.correctAnswer]} <Check size={14} />
                                          </div>
                                       )}
                                    </div>
                                 </div>
                               );
                             })}
                          </div>
                       </div>
                     )}
                  </div>
                )}
              </div>
           </div>

           {/* Navigation Footer */}
           <div className="bg-gray-800 border-t border-gray-700 p-6 flex justify-between items-center z-20">
              <button 
                onClick={handlePrev} 
                disabled={currentModuleIndex === 0 && currentLessonIndex === 0} 
                className="flex items-center gap-3 text-gray-300 hover:text-white disabled:opacity-30 px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors font-medium"
              >
                <ChevronLeft size={20} /> Previous Lesson
              </button>
              {currentLesson.type !== 'quiz' && (
                <button 
                  onClick={handleNext} 
                  className={`flex items-center gap-3 bg-brand-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-brand-500 shadow-lg shadow-brand-900/20 transition-all hover:translate-y-[-2px] ${isLastLessonOfCourse ? 'bg-green-600 hover:bg-green-500' : ''}`}
                >
                  {isLastLessonOfCourse ? 'Finish Course' : 'Next Lesson'} <ChevronRight size={20} />
                </button>
              )}
           </div>
        </div>

        {/* Collapsible Syllabus Sidebar */}
        <div className={`fixed lg:relative right-0 top-0 bottom-0 w-80 bg-gray-50 border-l border-gray-200 flex flex-col z-40 transform transition-transform duration-300 shadow-2xl lg:shadow-none ${showMobileSyllabus ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}`}>
           <div className="p-5 border-b border-gray-200 bg-white flex justify-between items-center">
              <h3 className="font-bold text-gray-800 text-lg">Course Syllabus</h3>
              <button onClick={() => setShowMobileSyllabus(false)} className="lg:hidden p-2 hover:bg-gray-100 rounded-full"><X size={20}/></button>
           </div>
           <div className="flex-1 overflow-y-auto">
             {content.modules.map((module, mIdx) => {
               const isOpen = expandedModules[module.id];
               return (
               <div key={module.id} className="border-b border-gray-100 last:border-0">
                 <button 
                    onClick={() => toggleModule(module.id)}
                    className="w-full px-4 py-4 bg-gray-50 hover:bg-gray-100 flex items-center justify-between transition-colors"
                 >
                    <span className="text-sm font-bold text-gray-700 uppercase tracking-wide text-left">{module.title}</span>
                    {isOpen ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                 </button>
                 
                 {isOpen && (
                    <div className="bg-white py-2">
                      {module.lessons.map((lesson, lIdx) => {
                        const isActive = mIdx === currentModuleIndex && lIdx === currentLessonIndex;
                        const isCompleted = mIdx < currentModuleIndex || (mIdx === currentModuleIndex && lIdx < currentLessonIndex);
                        
                        return (
                          <button 
                            key={lesson.id} 
                            disabled={!isCompleted && !isActive} 
                            onClick={() => { 
                                setCurrentModuleIndex(mIdx); 
                                setCurrentLessonIndex(lIdx); 
                                setQuizAnswers({}); 
                                setQuizScore(null); 
                                if (window.innerWidth < 1024) setShowMobileSyllabus(false); 
                            }} 
                            className={`w-full flex items-center gap-3 px-4 py-3 text-left text-sm transition-all border-l-4 ${
                                isActive 
                                ? 'bg-brand-50 text-brand-900 font-bold border-brand-600' 
                                : isCompleted 
                                    ? 'bg-white text-gray-600 hover:bg-gray-50 border-transparent' 
                                    : 'bg-white text-gray-300 border-transparent cursor-not-allowed'
                            }`}
                          >
                            <div className={`shrink-0`}>
                                {isCompleted ? (
                                    <CheckCircle size={18} className="text-green-500" />
                                ) : isActive ? (
                                    <PlayCircle size={18} className="text-brand-600" />
                                ) : (
                                    <Lock size={16} />
                                )}
                            </div>
                            <span className={`truncate ${isCompleted ? 'line-through decoration-gray-300' : ''}`}>{lesson.title}</span>
                          </button>
                        );
                      })}
                    </div>
                 )}
               </div>
             )})} 
           </div>
           
           {/* Progress Bar in Sidebar Footer */}
           <div className="p-6 bg-gray-100 border-t border-gray-200">
              <div className="flex justify-between text-xs font-bold text-gray-500 mb-2">
                 <span>Course Progress</span>
                 <span>{activeCourse.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                 <div className="bg-green-500 h-2 rounded-full transition-all duration-500" style={{ width: `${activeCourse.progress}%` }}></div>
              </div>
           </div>
        </div>
      </div>
    );
  };

  const renderDashboard = () => (
      <div className="max-w-7xl mx-auto px-4 py-8 min-h-screen">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"><div className="text-2xl font-bold text-gray-900">{enrolledCourses.length}</div><div className="text-sm text-gray-500">Enrolled Courses</div></div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"><div className="text-2xl font-bold text-yellow-500">{user.xp.toLocaleString()}</div><div className="text-sm text-gray-500">Experience Points</div></div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"><div className="text-2xl font-bold text-brand-600">${user.balance.toFixed(2)}</div><div className="text-sm text-gray-500">Wallet Balance</div></div>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-4">Jump Back In</h3>
        {enrolledCourses.length === 0 ? ( <button onClick={() => setCurrentView('courses')} className="bg-brand-600 text-white px-6 py-3 rounded-lg font-bold">Browse Catalog</button> ) : ( enrolledCourses.filter(c => !c.completed).map(course => (
            <div key={course.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 mb-4"><img src={course.image} alt={course.title} className="w-24 h-16 object-cover rounded-lg" /><div className="flex-1"><h4 className="font-bold text-gray-900 mb-1">{course.title}</h4><button onClick={() => handleContinueCourse(course.id)} className="text-sm font-bold text-brand-600">Resume Lesson</button></div></div>
        )) )}
      </div>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50 text-gray-900">
      <Confetti active={showConfetti} />
      {currentView !== 'classroom' && <Navbar currentView={currentView} setView={setCurrentView} user={user} />}
      <main className="flex-grow">
        {currentView === 'home' && renderHome()}
        {currentView === 'home' && renderCourses()} 
        {currentView === 'courses' && renderCourses()}
        {currentView === 'dashboard' && renderDashboard()}
        {currentView === 'profile' && renderProfile()}
        {currentView === 'leaderboard' && renderLeaderboard()}
        {currentView === 'classroom' && renderClassroom()}
        {currentView === 'certificate' && certificates.length > 0 && <CertificateView certificate={certificates[certificates.length - 1]} />}
      </main>
      {currentView !== 'classroom' && <Footer />}
      <PaymentModal course={paymentCourse} onClose={() => setPaymentCourse(null)} onSuccess={handlePaymentSuccess} />
      <CourseDetailModal course={courseToView} onClose={() => setCourseToView(null)} onEnroll={handleEnrollClick} isEnrolled={courseToView ? !!enrolledCourses.find(c => c.id === courseToView.id) : false} reviews={courseToView ? reviews.filter(r => r.courseId === courseToView.id) : []} onAddReview={handleAddReview} />
      {showCompletionModal && activeCourse && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
           <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center animate-fade-in-up relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-500 via-accent-gold to-brand-500"></div>
              <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6"><PartyPopper size={40} className="text-yellow-600" /></div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Congratulations!</h2>
              <p className="text-gray-500 mb-8">You have successfully completed <b>{activeCourse.title}</b>.</p>
              <button onClick={handleClaimCertificate} className="w-full bg-brand-900 text-white py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-brand-800 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"><Award size={24} className="text-accent-gold" />{enrolledCourses.find(c => c.id === activeCourse.id)?.paid ? "View Certificate" : "Claim Your Certificate"}</button>
              {!enrolledCourses.find(c => c.id === activeCourse.id)?.paid && <p className="text-xs text-gray-400 mt-4">Small processing fee applies for certificate generation.</p>}
           </div>
        </div>
      )}
      <ChatBot />
    </div>
  );
}
export default App;
