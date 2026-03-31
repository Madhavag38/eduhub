import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaEnvelope, FaLock, FaUserShield } from 'react-icons/fa';
const AdminSignin = () => {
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
      await login(email, password, 'admin');
    } catch (error) {
      if (error.response?.data?.msg === "Incorrect credentials") {
        setError('Invalid admin email or password. Please check your credentials.');
      } else if (error.response?.data?.msg === "Email and password required") {
        setError('Please enter both email and password.');
      } else if (error.response?.data?.errors) {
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
    <div className="min-h-screen bg-gradient-to-br from-gray-800 to-gray-900 py-12">
      <div className="max-w-md mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-slide-up">
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-6 py-8 text-center">
            <FaUserShield className="text-5xl text-primary-500 mx-auto mb-3" />
            <h2 className="text-3xl font-bold text-white">Admin Portal</h2>
            <p className="text-gray-400 mt-2">Access the admin dashboard</p>
          </div> 
          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg animate-fade-in">
                <p className="text-sm">{error}</p>
              </div>
            )}   
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Admin Email
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  required
                  className="input-field pl-10"
                  placeholder="admin@example.com"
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
              className="w-full bg-gradient-to-r from-gray-800 to-gray-900 text-white px-6 py-2 rounded-lg hover:from-gray-900 hover:to-gray-950 transition-all duration-200 transform hover:scale-105 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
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
                'Admin Sign In'
              )}
            </button>
            <p className="text-center text-gray-600">
              Don't have an admin account?{' '}
              <Link to="/admin/signup" className="text-primary-600 hover:text-primary-700 font-semibold">
                Create Admin Account
              </Link>
            </p>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Student Portal</span>
              </div>
            </div>   
            <Link
              to="/signin"
              className="block text-center text-gray-600 hover:text-gray-800"
            >
              Student Sign In
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
};
export default AdminSignin;