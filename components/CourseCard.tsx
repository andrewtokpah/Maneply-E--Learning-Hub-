
import React from 'react';
import { Clock, Book, User as UserIcon, Star, Info, PlayCircle } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  onEnroll: (course: Course) => void;
  onMoreInfo: (course: Course) => void;
  isEnrolled?: boolean;
  onContinue?: (courseId: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onEnroll, onMoreInfo, isEnrolled, onContinue }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full group">
      <div className="relative overflow-hidden h-48">
        <img 
          src={course.image} 
          alt={course.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-full text-xs font-bold text-brand-900 shadow-sm">
          {course.level}
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-wider bg-brand-50 px-2 py-0.5 rounded">{course.category}</span>
          <div className="flex items-center text-yellow-500 text-xs font-bold">
            <Star size={12} fill="currentColor" />
            <span className="ml-1">{course.rating || 4.8}</span>
          </div>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-brand-600 transition-colors">{course.title}</h3>
        <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-1">{course.description}</p>
        
        <div className="flex items-center justify-between text-gray-500 text-xs mb-5 pt-2 border-t border-gray-50">
          <div className="flex items-center gap-1"><UserIcon size={14} /> {course.instructor}</div>
          <div className="flex items-center gap-1"><Clock size={14} /> {course.duration}</div>
          <div className="flex items-center gap-1"><Book size={14} /> {course.lessons} Lessons</div>
        </div>
        
        <div className="mt-auto">
           <div className="flex items-center justify-between mb-3">
              <div className="text-2xl font-bold text-brand-900">
                {isEnrolled ? (
                  <span className="text-green-600 text-sm font-bold uppercase flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Enrolled
                  </span>
                ) : (
                  `$${course.price.toFixed(2)}`
                )}
              </div>
           </div>

           <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => onMoreInfo(course)}
                className="flex items-center justify-center gap-2 border border-gray-200 bg-white text-gray-700 px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-gray-50 hover:border-gray-300 transition-all"
              >
                <Info size={16} /> More Info
              </button>

              {isEnrolled ? (
                <button 
                  onClick={() => onContinue && onContinue(course.id)}
                  className="flex items-center justify-center gap-2 bg-brand-900 text-white px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-brand-800 transition-all"
                >
                  <PlayCircle size={16} /> Continue
                </button>
              ) : (
                <button 
                  onClick={() => onEnroll(course)}
                  className="bg-brand-500 text-white px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-brand-600 transition-all shadow-lg shadow-brand-500/20"
                >
                  Start Learning
                </button>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};
