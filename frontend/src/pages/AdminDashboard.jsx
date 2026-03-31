import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAdminCourses, getAllCourses } from '../services/api';
import CourseCard from '../components/CourseCard';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { FaPlusCircle, FaEdit, FaTrash, FaChartLine } from 'react-icons/fa';
const AdminDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalCourses: 0,
    publishedCourses: 0,
    draftCourses: 0
  });
  useEffect(() => {
    fetchCourses();
  }, []);
  const fetchCourses = async () => {
    try {
      const response = await getAdminCourses();
      setCourses(response.data.courses);
      setStats({
        totalCourses: response.data.courses.length,
        publishedCourses: response.data.courses.length,
        draftCourses: 0
      });
    } catch (error) {
      toast.error('Failed to fetch courses');
    } finally {
      setLoading(false);
    }
  };
  if (loading) return <LoadingSpinner />;
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">Admin Dashboard</h1>
          <p className="text-lg text-gray-600 mt-2">
            Manage your courses and track performance
          </p>
        </div>
        <Link
          to="/admin/create-course"
          className="flex items-center space-x-2 btn-primary"
        >
          <FaPlusCircle />
          <span>Create New Course</span>
        </Link>
      </div>
      {}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">Total Courses</p>
              <p className="text-3xl font-bold">{stats.totalCourses}</p>
            </div>
            <FaChartLine className="text-4xl text-blue-200" />
          </div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Published Courses</p>
              <p className="text-3xl font-bold">{stats.publishedCourses}</p>
            </div>
            <FaChartLine className="text-4xl text-green-200" />
          </div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">Total Students</p>
              <p className="text-3xl font-bold">Coming Soon</p>
            </div>
            <FaChartLine className="text-4xl text-purple-200" />
          </div>
        </div>
      </div>
      {}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">Your Courses</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {courses.map((course) => (
            <div key={course._id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 mb-2 line-clamp-1">{course.description}</p>
                  <div className="flex items-center space-x-4">
                    <span className="text-primary-600 font-semibold">
                      ₹{course.price}
                    </span>
                    <span className="text-sm text-gray-500">
                      Course ID: {course._id}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-3">
                  <Link
                    to={`/admin/edit-course/${course._id}`}
                    className="flex items-center space-x-1 px-3 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                  >
                    <FaEdit />
                    <span>Edit</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default AdminDashboard;