import React, { useState, useEffect } from 'react';
import { getAdminCourses } from '../services/api';
import { FaUsers, FaShoppingCart, FaRupeeSign, FaChartLine } from 'react-icons/fa';
const AdminAnalytics = () => {
  const [analytics, setAnalytics] = useState({
    totalCourses: 0,
    totalStudents: 0,
    totalRevenue: 0,
    averageRating: 0
  });
  useEffect(() => {
    fetchAnalytics();
  }, []);
  const fetchAnalytics = async () => {
    // Fetch analytics data from backend
    const response = await getAdminCourses();
    setAnalytics({
      totalCourses: response.data.courses.length,
      totalStudents: 150,
      totalRevenue: 25000,
      averageRating: 4.5
    });
  };
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Analytics Dashboard</h1>
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <FaUsers className="text-3xl text-primary-600 mb-3" />
          <p className="text-gray-600">Total Students</p>
          <p className="text-2xl font-bold">{analytics.totalStudents}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <FaShoppingCart className="text-3xl text-primary-600 mb-3" />
          <p className="text-gray-600">Total Sales</p>
          <p className="text-2xl font-bold">{analytics.totalCourses}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <FaRupeeSign className="text-3xl text-primary-600 mb-3" />
          <p className="text-gray-600">Total Revenue</p>
          <p className="text-2xl font-bold">₹{analytics.totalRevenue}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <FaChartLine className="text-3xl text-primary-600 mb-3" />
          <p className="text-gray-600">Average Rating</p>
          <p className="text-2xl font-bold">{analytics.averageRating}/5</p>
        </div>
      </div>
    </div>
  );
};
export default AdminAnalytics;