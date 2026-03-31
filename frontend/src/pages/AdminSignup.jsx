import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { adminSignup } from '../services/api';
import toast from 'react-hot-toast';
import { FaUser, FaEnvelope, FaLock, FaUserShield, FaCheck, FaTimes } from 'react-icons/fa';
const AdminSignup = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    special: false
  });
  const validatePassword = (password) => {
    const validations = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      special: /[^a-zA-Z0-9]/.test(password)
    };
    setPasswordStrength(validations);
    return Object.values(validations).every(v => v === true);
  };
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    return emailRegex.test(email);
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null
      });
    }
    if (name === 'password') {
      validatePassword(value);
    }
  };
  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstname.trim()) newErrors.firstname = 'First name is required';
    if (!formData.lastname.trim()) newErrors.lastname = 'Last name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address (e.g., admin@example.com)';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must meet all requirements below';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    setLoading(true);
    try {
      await adminSignup(formData);
      toast.success('Admin account created successfully! Please sign in.');
      navigate('/admin/signin');
    } catch (error) {
      if (error.response?.data?.errors) {
        const backendErrors = {};
        error.response.data.errors.forEach(err => {
          backendErrors[err.path[0]] = err.message;
        });
        setErrors(backendErrors);
        toast.error('Please fix the validation errors');
      } else if (error.response?.data?.msg === "Admin already exists") {
        setErrors({ email: 'Admin account already exists with this email' });
        toast.error('Admin already exists');
      } else {
        toast.error(error.response?.data?.msg || 'Signup failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 to-gray-900 py-12">
      <div className="max-w-md mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-slide-up">
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-6 py-8 text-center">
            <FaUserShield className="text-5xl text-primary-500 mx-auto mb-3" />
            <h2 className="text-3xl font-bold text-white">Create Admin Account</h2>
            <p className="text-gray-400 mt-2">Register as an administrator</p>
          </div>
          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  First Name *
                </label>
                <div className="relative">
                  <FaUser className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    name="firstname"
                    value={formData.firstname}
                    onChange={handleChange}
                    required
                    className={`input-field pl-10 ${errors.firstname ? 'border-red-500' : ''}`}
                    placeholder="John"
                  />
                </div>
                {errors.firstname && (
                  <p className="text-red-500 text-xs mt-1">{errors.firstname}</p>
                )}
              </div>
              
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastname"
                  value={formData.lastname}
                  onChange={handleChange}
                  required
                  className={`input-field ${errors.lastname ? 'border-red-500' : ''}`}
                  placeholder="Doe"
                />
                {errors.lastname && (
                  <p className="text-red-500 text-xs mt-1">{errors.lastname}</p>
                )}
              </div>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email Address *
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`input-field pl-10 ${errors.email ? 'border-red-500' : ''}`}
                  placeholder="admin@example.com"
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>   
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Password *
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className={`input-field pl-10 ${errors.password ? 'border-red-500' : ''}`}
                  placeholder="Create a strong password"
                />
              </div>
              {}
              {formData.password && (
                <div className="mt-2 space-y-1 bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Password Requirements:</p>
                  <div className="flex items-center space-x-2 text-sm">
                    {passwordStrength.length ? 
                      <FaCheck className="text-green-500" /> : 
                      <FaTimes className="text-gray-400" />}
                    <span className={passwordStrength.length ? 'text-green-600' : 'text-gray-600'}>
                      At least 8 characters
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    {passwordStrength.uppercase ? 
                      <FaCheck className="text-green-500" /> : 
                      <FaTimes className="text-gray-400" />}
                    <span className={passwordStrength.uppercase ? 'text-green-600' : 'text-gray-600'}>
                      One uppercase letter (A-Z)
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    {passwordStrength.lowercase ? 
                      <FaCheck className="text-green-500" /> : 
                      <FaTimes className="text-gray-400" />}
                    <span className={passwordStrength.lowercase ? 'text-green-600' : 'text-gray-600'}>
                      One lowercase letter (a-z)
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    {passwordStrength.special ? 
                      <FaCheck className="text-green-500" /> : 
                      <FaTimes className="text-gray-400" />}
                    <span className={passwordStrength.special ? 'text-green-600' : 'text-gray-600'}>
                      One special character (!@#$%^&* etc.)
                    </span>
                  </div>
                </div>
              )}
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-gray-800 to-gray-900 text-white px-6 py-2 rounded-lg hover:from-gray-900 hover:to-gray-950 transition-all duration-200 transform hover:scale-105 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating Account...
                </span>
              ) : (
                'Create Admin Account'
              )}
            </button>
            <p className="text-center text-gray-600">
              Already have an admin account?{' '}
              <Link to="/admin/signin" className="text-primary-600 hover:text-primary-700 font-semibold">
                Sign In
              </Link>
            </p>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Student Account</span>
              </div>
            </div>
            <Link
              to="/signup"
              className="block text-center text-gray-600 hover:text-gray-800"
            >
              Create a student account
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
};
export default AdminSignup;