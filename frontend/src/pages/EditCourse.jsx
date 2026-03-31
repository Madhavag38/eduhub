import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getAdminCourses, updateCourse } from '../services/api';
import toast from 'react-hot-toast';
import { FaEdit, FaSave } from 'react-icons/fa';
import LoadingSpinner from '../components/LoadingSpinner';
const EditCourse = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    imageurl: '',
    courseId: courseId
  });
  useEffect(() => {
    fetchCourse();
  }, []);
  const fetchCourse = async () => {
    try {
      const response = await getAdminCourses();
      const course = response.data.courses.find(c => c._id === courseId);
      if (course) {
        setFormData({
          title: course.title,
          description: course.description,
          price: course.price,
          imageurl: course.imageurl || '',
          courseId: courseId
        });
      } else {
        toast.error('Course not found');
        navigate('/admin/dashboard');
      }
    } catch (error) {
      toast.error('Failed to fetch course');
      navigate('/admin/dashboard');
    } finally {
      setFetching(false);
    }
  };
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateCourse(formData);
      toast.success('Course updated successfully!');
      navigate('/admin/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.msg || 'Failed to update course');
    } finally {
      setLoading(false);
    }
  };
  if (fetching) return <LoadingSpinner />;
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-8">
          <div className="flex items-center space-x-3">
            <FaEdit className="text-3xl text-white" />
            <h1 className="text-3xl font-bold text-white">Edit Course</h1>
          </div>
          <p className="text-blue-100 mt-2">Update your course information</p>
        </div>        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Course Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="input-field"
            />
          </div>         
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Course Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="5"
              className="input-field"
            ></textarea>
          </div>          
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Price (₹) *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              className="input-field"
              min="0"
              step="1"
            />
          </div>      
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Course Image URL
            </label>
            <input
              type="url"
              name="imageurl"
              value={formData.imageurl}
              onChange={handleChange}
              className="input-field"
            />
          </div>  
          <div className="flex space-x-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary disabled:opacity-50"
            >
              {loading ? 'Updating...' : 'Update Course'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin/dashboard')}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default EditCourse;