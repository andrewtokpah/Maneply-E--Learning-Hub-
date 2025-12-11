
import React, { useState } from 'react';
import { X, Clock, Book, User, Star, CheckCircle, PlayCircle, FileText, Lock, ChevronDown, ChevronUp, Award, Send, Target, Briefcase } from 'lucide-react';
import { Course, CourseContent, Review } from '../types';
import { COURSE_CONTENTS, GENERIC_COURSE_CONTENT } from '../constants';

interface CourseDetailModalProps {
  course: Course | null;
  onClose: () => void;
  onEnroll: (course: Course) => void;
  isEnrolled: boolean;
  reviews?: Review[];
  onAddReview?: (courseId: string, rating: number, comment: string) => void;
}

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({ course, onClose, onEnroll, isEnrolled, reviews = [], onAddReview }) => {
  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');

  // Safe derivation of content for hooks
  const content: CourseContent | null = course 
    ? (COURSE_CONTENTS[course.id] || GENERIC_COURSE_CONTENT) 
    : null;
  
  // Initialize open state for the first module
  React.useEffect(() => {
    if (content && content.modules.length > 0 && !activeModule) {
      setActiveModule(content.modules[0].id);
    }
  }, [content, activeModule]);

  // Early return MUST happen after all hooks
  if (!course || !content) return null;

  const toggleModule = (id: string) => {
    setActiveModule(activeModule === id ? null : id);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (onAddReview && newReviewComment.trim()) {
      onAddReview(course.id, newReviewRating, newReviewComment);
      setNewReviewComment('');
      setNewReviewRating(5);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-fade-in-up">
        
        {/* Header Image Area */}
        <div className="relative h-48 sm:h-64 flex-shrink-0">
          <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full backdrop-blur transition-all"
          >
            <X size={24} />
          </button>

          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className="flex items-center gap-2 mb-2 text-sm font-medium">
              <span className="bg-brand-500 px-2 py-0.5 rounded">{course.category}</span>
              <span className="flex items-center gap-1 text-yellow-400">
                <Star size={14} fill="currentColor" /> 
                {course.rating || '4.8'} ({course.reviewCount || reviews.length || 120} reviews)
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight shadow-black drop-shadow-lg">{course.title}</h2>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto flex flex-col md:flex-row">
          
          {/* Left: Details */}
          <div className="p-6 md:p-8 flex-1 space-y-8">
             
             {/* Quick Stats */}
             <div className="flex flex-wrap gap-4 md:gap-8 p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-brand-100 text-brand-600 rounded-full"><User size={20} /></div>
                   <div>
                      <div className="text-xs text-gray-500 uppercase">Instructor</div>
                      <div className="font-bold text-gray-900">{course.instructor}</div>
                   </div>
                </div>
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-yellow-100 text-yellow-600 rounded-full"><Clock size={20} /></div>
                   <div>
                      <div className="text-xs text-gray-500 uppercase">Duration</div>
                      <div className="font-bold text-gray-900">{course.duration}</div>
                   </div>
                </div>
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-green-100 text-green-600 rounded-full"><Book size={20} /></div>
                   <div>
                      <div className="text-xs text-gray-500 uppercase">Lessons</div>
                      <div className="font-bold text-gray-900">{course.lessons}</div>
                   </div>
                </div>
             </div>

             {/* Description */}
             <div>
               <h3 className="text-xl font-bold text-gray-900 mb-3">About This Course</h3>
               <p className="text-gray-600 leading-relaxed">
                 {course.description} This comprehensive course is designed to take you from beginner to advanced. 
                 You will learn through practical examples, quizzes, and real-world projects.
               </p>
             </div>

             {/* Benefits & Opportunities */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {/* Benefits */}
               <div className="bg-brand-50/50 p-5 rounded-xl border border-brand-100">
                 <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                   <Target size={18} className="text-brand-600" /> Skills You'll Gain
                 </h4>
                 <ul className="space-y-2">
                   {(course.benefits || ["Master core concepts", "Build real-world projects", "Get certified", "Community support"]).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                         <CheckCircle size={14} className="text-green-500 mt-0.5 shrink-0" />
                         {item}
                      </li>
                   ))}
                 </ul>
               </div>

               {/* Opportunities */}
               <div className="bg-yellow-50/50 p-5 rounded-xl border border-yellow-100">
                 <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                   <Briefcase size={18} className="text-yellow-600" /> Career Opportunities
                 </h4>
                 <ul className="space-y-2">
                   {(course.opportunities || ["Freelancer", "Junior Developer", "Consultant", "Entrepreneur"]).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                         <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mt-1.5 shrink-0"></div>
                         {item}
                      </li>
                   ))}
                 </ul>
               </div>
             </div>

             {/* Syllabus */}
             <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Course Content</h3>
                <div className="border border-gray-200 rounded-xl overflow-hidden">
                   {content.modules.map((module) => (
                     <div key={module.id} className="border-b border-gray-200 last:border-0">
                        <button 
                          onClick={() => toggleModule(module.id)}
                          className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
                        >
                           <div className="font-bold text-gray-800 flex items-center gap-2">
                              {activeModule === module.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                              {module.title}
                           </div>
                           <span className="text-xs text-gray-500">{module.lessons.length} lessons</span>
                        </button>
                        
                        {activeModule === module.id && (
                          <div className="bg-white p-2 space-y-1">
                             {module.lessons.map((lesson) => (
                               <div key={lesson.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg text-sm text-gray-600">
                                  <div className="text-gray-400">
                                     {lesson.type === 'video' && <PlayCircle size={16} />}
                                     {lesson.type === 'reading' && <FileText size={16} />}
                                     {lesson.type === 'quiz' && <CheckCircle size={16} />}
                                  </div>
                                  <span className="flex-1">{lesson.title}</span>
                                  <span className="text-xs text-gray-400">{lesson.duration}</span>
                                  {!isEnrolled && <Lock size={12} className="text-gray-300" />}
                               </div>
                             ))}
                          </div>
                        )}
                     </div>
                   ))}
                </div>
             </div>

             {/* Reviews Section */}
             <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Student Reviews</h3>
                
                {/* Add Review Form */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mb-6">
                  <h4 className="font-bold text-sm text-gray-700 mb-3">Write a Review</h4>
                  <form onSubmit={handleSubmitReview}>
                    <div className="flex items-center gap-1 mb-3">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setNewReviewRating(star)}
                          className={`transition-colors ${star <= newReviewRating ? 'text-yellow-400' : 'text-gray-300'}`}
                        >
                          <Star size={20} fill="currentColor" />
                        </button>
                      ))}
                    </div>
                    <textarea 
                      value={newReviewComment}
                      onChange={(e) => setNewReviewComment(e.target.value)}
                      placeholder="Share your experience..."
                      className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 outline-none resize-none"
                      rows={3}
                    />
                    <div className="flex justify-end mt-2">
                       <button 
                         type="submit"
                         disabled={!newReviewComment.trim()}
                         className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed"
                       >
                         Submit Review
                       </button>
                    </div>
                  </form>
                </div>

                {/* Review List */}
                <div className="space-y-4">
                  {reviews.length === 0 ? (
                    <div className="text-center py-6 text-gray-500 text-sm italic">No reviews yet. Be the first!</div>
                  ) : (
                    reviews.map((review) => (
                      <div key={review.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex justify-between items-start mb-2">
                          <div className="font-bold text-gray-900 text-sm">{review.userName}</div>
                          <div className="text-xs text-gray-400">{review.date}</div>
                        </div>
                        <div className="flex text-yellow-400 mb-2">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-gray-200"} />
                          ))}
                        </div>
                        <p className="text-sm text-gray-600">{review.comment}</p>
                      </div>
                    ))
                  )}
                </div>
             </div>

          </div>

          {/* Right: Sticky CTA */}
          <div className="p-6 bg-gray-50 md:w-80 border-t md:border-t-0 md:border-l border-gray-200 flex flex-col">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 sticky top-6">
                <div className="text-3xl font-bold text-brand-900 mb-2">
                   {isEnrolled ? "Enrolled" : `$${course.price.toFixed(2)}`}
                </div>
                {!isEnrolled && <div className="text-sm text-gray-500 mb-6">One-time payment. Lifetime access.</div>}

                <button 
                  onClick={() => onEnroll(course)}
                  className={`w-full py-3 rounded-xl font-bold shadow-lg transition-all mb-4 flex items-center justify-center gap-2 ${
                    isEnrolled 
                    ? 'bg-brand-900 text-white hover:bg-brand-800' 
                    : 'bg-brand-500 text-white hover:bg-brand-600 shadow-brand-500/20'
                  }`}
                >
                  {isEnrolled ? 'Continue Learning' : 'Start Learning'}
                </button>
                
                <p className="text-center text-xs text-gray-400 mb-4">30-Day Money-Back Guarantee</p>
                
                <div className="space-y-3 border-t border-gray-100 pt-4">
                   <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Award size={16} className="text-brand-500" /> Official Certificate
                   </div>
                   <div className="flex items-center gap-2 text-sm text-gray-600">
                      <FileText size={16} className="text-brand-500" /> {course.lessons} Lessons
                   </div>
                   <div className="flex items-center gap-2 text-sm text-gray-600">
                      <User size={16} className="text-brand-500" /> Expert Instructor
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};