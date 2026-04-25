import React from 'react';
import { FaCheckCircle, FaCircle } from 'react-icons/fa';

const CourseProgress = ({ lessons, completedLessons }) => {
  // Calculate progress percentage
  const progress = lessons.length > 0 ? (completedLessons.length / lessons.length) * 100 : 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
        Your Progress
      </h3>
      
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="text-gray-600 dark:text-gray-300">Course Completion</span>
          <span className="font-semibold text-primary-600 dark:text-primary-400">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-green-500 to-green-600 rounded-full h-3 transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      
      {/* Lessons List */}
      <div className="space-y-3">
        <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">
          Course Content ({completedLessons.length}/{lessons.length} completed)
        </h4>
        {lessons.map((lesson, index) => (
          <div 
            key={index} 
            className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
              completedLessons.includes(lesson.id) 
                ? 'bg-green-50 dark:bg-green-900/20' 
                : 'bg-gray-50 dark:bg-gray-700/50'
            }`}
          >
            {completedLessons.includes(lesson.id) ? (
              <FaCheckCircle className="text-green-500 text-lg flex-shrink-0" />
            ) : (
              <FaCircle className="text-gray-400 dark:text-gray-500 text-lg flex-shrink-0" />
            )}
            <span className={`flex-1 text-gray-700 dark:text-gray-300 ${
              completedLessons.includes(lesson.id) 
                ? 'line-through text-gray-500 dark:text-gray-500' 
                : ''
            }`}>
              {lesson.title}
            </span>
            {lesson.duration && (
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {lesson.duration}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseProgress;