import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaEnvelope, FaLock, FaGraduationCap } from 'react-icons/fa';
import toast from 'react-hot-toast';
const Signin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    return emailRegex.test(email);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }    
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }   
    setLoading(true);
    setError('');  
    try {
      await login(email, password, 'user');
    } catch (error) {
      if (error.response?.data?.msg === "Incorrect credentials") {
        setError('Invalid email or password. Please check your credentials.');
      } else if (error.response?.data?.msg === "Email and password required") {
        setError('Please enter both email and password.');
      } else if (error.response?.data?.errors) {
        // Handle Zod validation errors
        const validationErrors = error.response.data.errors;
        if (validationErrors[0]?.path[0] === 'email') {
          setError('Invalid email format.');
        } else {
          setError('Validation error. Please check your input.');
        }
      } else {
        setError(error.response?.data?.msg || 'Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 py-12">
      <div className="max-w-md mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-slide-up">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-8 text-center">
            <FaGraduationCap className="text-5xl text-white mx-auto mb-3" />
            <h2 className="text-3xl font-bold text-white">Welcome Back</h2>
            <p className="text-primary-100 mt-2">Sign in to continue learning</p>
          </div>   
          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg animate-fade-in">
                <p className="text-sm">{error}</p>
              </div>
            )}  
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email Address
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError(''); // Clear error when user starts typing
                  }}
                  required
                  className="input-field pl-10"
                  placeholder="you@example.com"
                />
              </div>
            </div>   
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(''); 
                  }}
                  required
                  className="input-field pl-10"
                  placeholder="Enter your password"
                />
              </div>
            </div>  
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Signing In...
                </span>
              ) : (
                'Sign In'
              )}
            </button> 
            <p className="text-center text-gray-600">
              Don't have an account?{' '}
              <Link to="/signup" className="text-primary-600 hover:text-primary-700 font-semibold">
                Sign Up
              </Link>
            </p>   
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Admin Portal</span>
              </div>
            </div>
            <Link
              to="/admin/signin"
              className="block text-center text-primary-600 hover:text-primary-700 font-semibold"
            >
              Admin Sign In
            </Link>
            <Link
              to="/admin/signup"
              className="block text-center text-sm text-gray-500 hover:text-gray-700"
            >
              Need to create an admin account? Sign up here
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
};
export default Signin;