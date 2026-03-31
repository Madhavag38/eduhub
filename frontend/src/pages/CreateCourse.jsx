import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCourse } from '../services/api';
import toast from 'react-hot-toast';
import { FaPlusCircle, FaUpload } from 'react-icons/fa';
const CreateCourse = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    imageurl: ''
  });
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
      await createCourse(formData);
      toast.success('Course created successfully!');
      navigate('/admin/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.msg || 'Failed to create course');
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-primary-600 to-primary-800 px-6 py-8">
          <div className="flex items-center space-x-3">
            <FaPlusCircle className="text-3xl text-white" />
            <h1 className="text-3xl font-bold text-white">Create New Course</h1>
          </div>
          <p className="text-primary-100 mt-2">Share your knowledge with the world</p>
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
              placeholder="Enter an engaging course title"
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
              placeholder="Describe what students will learn..."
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
              placeholder="Enter course price"
              min="0"
              step="1"
            />
          </div>        
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Course Image URL
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="url"
                name="imageurl"
                value={formData.imageurl}
                onChange={handleChange}
                className="input-field"
                placeholder="https://example.com/image.jpg"
              />
              <FaUpload className="text-gray-400 text-xl" />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Provide a URL for the course thumbnail image
            </p>
          </div>          
          <div className="flex space-x-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary disabled:opacity-50"
            >
              {loading ? 'Creating Course...' : 'Create Course'}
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
export default CreateCourse;