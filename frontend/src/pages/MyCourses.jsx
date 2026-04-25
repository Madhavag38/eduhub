import React, { useState, useEffect } from 'react';
import { getUserPurchases, getAllCourses } from '../services/api';
import { getMockPurchasedCourses } from '../services/mockPayment';
import CourseCard from '../components/CourseCard';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { FaBookOpen } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';

const MyCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchMyCourses();
    }
  }, [isAuthenticated]);

  const fetchMyCourses = async () => {
    try {
      // First get all courses
      const allCoursesResponse = await getAllCourses();
      const allCourses = allCoursesResponse.data.courses || [];
      
      // Get purchased course IDs from backend
      let backendPurchasedIds = [];
      try {
        const purchasesResponse = await getUserPurchases();
        backendPurchasedIds = purchasesResponse.data.purchase?.map(p => p.courseId) || [];
      } catch (error) {
        console.log('No backend purchases yet');
      }
      
      // Get mock purchased course IDs from localStorage
      const mockPurchasedIds = getMockPurchasedCourses();
      
      // Combine both backend and mock purchases
      const allPurchasedIds = [...new Set([...backendPurchasedIds, ...mockPurchasedIds])];
      
      console.log('Backend purchases:', backendPurchasedIds);
      console.log('Mock purchases:', mockPurchasedIds);
      console.log('All purchased IDs:', allPurchasedIds);
      
      // Filter courses that are purchased
      const purchasedCourses = allCourses.filter(course => 
        allPurchasedIds.includes(course._id)
      );
      
      setCourses(purchasedCourses);
    } catch (error) {
      console.error('Failed to fetch courses:', error);
      toast.error('Failed to fetch your courses');
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <FaBookOpen className="text-4xl text-primary-600" />
            <h1 className="text-4xl font-bold text-gray-800 dark:text-white">My Courses</h1>
          </div>
          {/* Clear Mock Purchases Button for Testing */}
          <button
            onClick={() => {
              if (window.confirm('Clear all mock purchases? (This will not affect real purchases)')) {
                localStorage.removeItem('mockPurchasedCourses');
                fetchMyCourses();
                toast.success('Mock purchases cleared!');
              }
            }}
            className="text-sm text-red-500 hover:text-red-600"
          >
            Clear Mock Purchases
          </button>
        </div>
        <p className="text-lg text-gray-600 dark:text-gray-300 mt-2">
          Courses you've purchased and can access
        </p>
      </div>
      
      {courses.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <FaBookOpen className="text-6xl text-gray-400 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
            You haven't purchased any courses yet
          </p>
          <a href="/courses" className="btn-primary inline-block">
            Browse Courses
          </a>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <CourseCard
              key={course._id}
              course={course}
              isPurchased={true}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCourses;