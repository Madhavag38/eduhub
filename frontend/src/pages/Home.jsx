import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaChalkboardTeacher, FaUsers, FaCertificate, FaArrowRight } from 'react-icons/fa';
const Home = () => {
  const features = [
    {
      icon: <FaChalkboardTeacher className="text-4xl text-primary-600" />,
      title: 'Expert Instructors',
      description: 'Learn from industry professionals with years of experience'
    },
    {
      icon: <FaUsers className="text-4xl text-primary-600" />,
      title: 'Community Learning',
      description: 'Join a community of thousands of learners worldwide'
    },
    {
      icon: <FaCertificate className="text-4xl text-primary-600" />,
      title: 'Certification',
      description: 'Earn certificates upon course completion'
    }
  ];
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Unlock Your Learning Potential
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Join thousands of students and start your journey to mastery today
            </p>
            <Link
              to="/courses"
              className="inline-flex items-center space-x-2 bg-white text-primary-600 px-8 py-3 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <span>Explore Courses</span>
              <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </div>
      {}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Why Choose EduHub?
          </h2>
          <p className="text-xl text-gray-600">
            Experience the best way to learn online
          </p>
        </div>  
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-lg text-center card-hover"
            >
              <div className="flex justify-center mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
      {}
      <div className="bg-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl mb-8 text-gray-300">
            Get access to premium courses and start learning today
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center space-x-2 bg-primary-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-700 transform hover:scale-105 transition-all duration-200"
          >
            <span>Get Started Free</span>
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
};
export default Home;