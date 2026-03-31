import React, { useState } from 'react';
import { FaCheckCircle, FaCircle } from 'react-icons/fa';
const CourseProgress = ({ lessons, completedLessons }) => {
  const progress = (completedLessons.length / lessons.length) * 100;
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-4">Your Progress</h3>
      <div className="mb-4">
        <div className="flex justify-between mb-2">
          <span>Course Completion</span>
          <span className="font-semibold">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-500 rounded-full h-2 transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      <div className="space-y-2">
        {lessons.map((lesson, index) => (
          <div key={index} className="flex items-center space-x-3">
            {completedLessons.includes(lesson.id) ? (
              <FaCheckCircle className="text-green-500" />
            ) : (
              <FaCircle className="text-gray-300" />
            )}
            <span className={completedLessons.includes(lesson.id) ? 'line-through text-gray-500' : ''}>
              {lesson.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
export default CourseProgress;