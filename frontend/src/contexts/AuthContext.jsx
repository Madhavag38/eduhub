import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { userSignin, adminSignin, userSignup, adminSignup } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Calculate initial auth state directly during render
  // This avoids the need for an Effect that calls setState
  const getInitialAuthState = () => {
    const token = localStorage.getItem('token');
    const storedUserType = localStorage.getItem('userType');
    
    if (token && storedUserType) {
      return {
        isAuthenticated: true,
        userType: storedUserType
      };
    }
    return {
      isAuthenticated: false,
      userType: null
    };
  };

  // We don't need an Effect - we can compute this during initialization
  // But since we need to set loading to false after initial check,
  // we'll use useEffect only for that
  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUserType = localStorage.getItem('userType');
    
    if (token && storedUserType) {
      setIsAuthenticated(true);
      setUserType(storedUserType);
    }
    setLoading(false);
  }, []); // Empty dependency array - runs once on mount

  const login = async (email, password, type) => {
    try {
      let response;
      if (type === 'user') {
        response = await userSignin({ email, password });
      } else {
        response = await adminSignin({ email, password });
      }
      
      const { token } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('userType', type);
      
      // Clear mock purchases for new login session
      sessionStorage.setItem('mockPurchasesCleared', 'true');
      localStorage.removeItem('mockPurchasedCourses');
      
      setIsAuthenticated(true);
      setUserType(type);
      
      toast.success('Login successful!');
      navigate(type === 'admin' ? '/admin/dashboard' : '/courses');
    } catch (error) {
      toast.error(error.response?.data?.msg || 'Login failed');
      throw error;
    }
  };

  const signup = async (userData, type) => {
    try {
      if (type === 'user') {
        await userSignup(userData);
      } else {
        await adminSignup(userData);
      }
      
      toast.success('Signup successful! Please login.');
      navigate(type === 'admin' ? '/admin/signin' : '/signin');
    } catch (error) {
      toast.error(error.response?.data?.msg || 'Signup failed');
      throw error;
    }
  };

  const logout = () => {
    // Clear all user-specific data from localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    
    // Clear mock purchases on logout
    localStorage.removeItem('mockPurchasedCourses');
    sessionStorage.removeItem('mockPurchasesCleared');
    
    setIsAuthenticated(false);
    setUserType(null);
    setUser(null);
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        userType,
        loading,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};