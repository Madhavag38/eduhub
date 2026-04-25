import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaChalkboardTeacher, FaUsers, FaCertificate, FaArrowRight, 
  FaStar, FaMobile, FaTrophy, FaClock, FaVideo,
  FaCheckCircle, FaBookOpen, FaUserGraduate, FaGlobe,
  FaLinkedin, FaTwitter, FaGithub, FaQuoteLeft,
  FaHeart
} from 'react-icons/fa';
import { getAllCourses } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
const Home = () => {
  const navigate = useNavigate();
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchFeaturedCourses();
  }, []);
  const fetchFeaturedCourses = async () => {
    try {
      const response = await getAllCourses();
      setFeaturedCourses(response.data.courses?.slice(0, 3) || []);
    } catch (error) {
      console.error('Failed to fetch courses:', error);
    } finally {
      setLoading(false);
    }
  };
  const stats = [
    { icon: <FaUsers className="text-4xl" />, value: "50,000+", label: "Active Students" },
    { icon: <FaBookOpen className="text-4xl" />, value: "500+", label: "Courses Available" },
    { icon: <FaUserGraduate className="text-4xl" />, value: "200+", label: "Expert Instructors" },
    { icon: <FaGlobe className="text-4xl" />, value: "100+", label: "Countries" }
  ];
  const features = [
    {
      icon: <FaChalkboardTeacher className="text-4xl text-primary-600" />,
      title: 'Expert Instructors',
      description: 'Learn from industry professionals with years of experience'
    },
    {
      icon: <FaVideo className="text-4xl text-primary-600" />,
      title: 'High Quality Videos',
      description: 'HD video content with transcripts and subtitles'
    },
    {
      icon: <FaCertificate className="text-4xl text-primary-600" />,
      title: 'Certificate of Completion',
      description: 'Earn certificates to showcase your achievements'
    },
    {
      icon: <FaMobile className="text-4xl text-primary-600" />,
      title: 'Mobile Friendly',
      description: 'Learn anytime, anywhere on any device'
    },
    {
      icon: <FaTrophy className="text-4xl text-primary-600" />,
      title: 'Career Focused',
      description: 'Courses designed to boost your career'
    },
    {
      icon: <FaClock className="text-4xl text-primary-600" />,
      title: 'Lifetime Access',
      description: 'Access your courses anytime, forever'
    }
  ];
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer",
      image: "https://randomuser.me/api/portraits/women/1.jpg",
      text: "The courses on EduHub transformed my career. I went from knowing nothing to landing my dream job!",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Data Scientist",
      image: "https://randomuser.me/api/portraits/men/2.jpg",
      text: "Best learning platform I've ever used. The instructors are amazing and the content is up-to-date.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Full Stack Developer",
      image: "https://randomuser.me/api/portraits/women/3.jpg",
      text: "The practical projects and real-world examples made all the difference. Highly recommended!",
      rating: 5
    }
  ];
  const categories = [
    { name: "Web Development", icon: "💻", count: "150+ courses" },
    { name: "Data Science", icon: "📊", count: "80+ courses" },
    { name: "Mobile Development", icon: "📱", count: "60+ courses" },
    { name: "Cloud Computing", icon: "☁️", count: "40+ courses" },
    { name: "AI & Machine Learning", icon: "🤖", count: "50+ courses" },
    { name: "DevOps", icon: "🚀", count: "35+ courses" }
  ];
  return (
    <div className="min-h-screen">
      {}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-in-left">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Learn Without Limits
              </h1>
              <p className="text-xl md:text-2xl text-primary-100 mb-8 leading-relaxed">
                Master new skills, advance your career, and join millions of learners worldwide.
                Start your learning journey today!
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/courses"
                  className="inline-flex items-center space-x-2 bg-white text-primary-600 px-8 py-3 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  <span>Start Learning Now</span>
                  <FaArrowRight />
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center space-x-2 border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-primary-600 transition-all duration-200"
                >
                  <span>Join for Free</span>
                </Link>
              </div>
            </div>
            
            <div className="relative fade-in-right">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=400&fit=crop"
                alt="Students learning"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 flex items-center space-x-3">
                <div className="bg-green-500 rounded-full p-2">
                  <FaCheckCircle className="text-white text-xl" />
                </div>
                <div>
                  <p className="text-gray-800 font-bold">2000+ Students</p>
                  <p className="text-gray-500 text-sm">Joined this month</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {}
      <div className="bg-white dark:bg-gray-800 py-16 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-primary-600 dark:text-primary-400 flex justify-center mb-3">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-800 dark:text-white">{stat.value}</div>
                <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {}
      <div className="bg-gray-50 dark:bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
              Featured Courses
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Start with our most popular courses, hand-picked by experts
            </p>
          </div>
          
          {loading ? (
            <LoadingSpinner />
          ) : featuredCourses.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCourses.map((course, index) => (
                <div 
                  key={course._id}
                  className="fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div 
                    onClick={() => navigate(`/course/${course._id}`)}
                    className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                  >
                    <img
                      src={course.imageurl || 'https://via.placeholder.com/400x250?text=Course+Preview'}
                      alt={course.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <div className="flex items-center space-x-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} className="text-yellow-400" />
                        ))}
                        <span className="text-gray-500 text-sm ml-2">(4.8)</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                        {course.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                        {course.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-primary-600">
                          ₹{course.price}
                        </span>
                        <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                          Enroll Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No courses available yet. Please login as admin to add courses.</p>
          )}
          
          <div className="text-center mt-12">
            <Link
              to="/courses"
              className="inline-flex items-center space-x-2 bg-primary-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-700 transition-all duration-200"
            >
              <span>View All Courses</span>
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </div>

      {}
      <div className="bg-white dark:bg-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
              Explore by Category
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Find the perfect course for your goals
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 text-center hover:shadow-lg transition-all cursor-pointer fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="font-semibold text-gray-800 dark:text-white">{category.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{category.count}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {}
      <div className="bg-gradient-to-br from-gray-50 to-primary-50 dark:from-gray-900 dark:to-primary-900/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
              Why Choose EduHub?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              We provide the best learning experience
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {}
      <div className="bg-white dark:bg-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
              What Our Students Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Join thousands of satisfied learners
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-700 rounded-xl p-8 relative fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <FaQuoteLeft className="text-primary-300 text-3xl mb-4" />
                <p className="text-gray-600 dark:text-gray-300 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-1 mt-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-sm" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {}
      <div className="bg-gray-50 dark:bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-gray-500 dark:text-gray-400 text-lg">Trusted by students from top companies</p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
            <span className="text-2xl font-bold text-gray-400 dark:text-gray-600">MICROSOFT</span>
            <span className="text-2xl font-bold text-gray-400 dark:text-gray-600">GOOGLE</span>
            <span className="text-2xl font-bold text-gray-400 dark:text-gray-600">AMAZON</span>
            <span className="text-2xl font-bold text-gray-400 dark:text-gray-600">META</span>
            <span className="text-2xl font-bold text-gray-400 dark:text-gray-600">NETFLIX</span>
          </div>
        </div>
      </div>

      {}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Learning Journey?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Join thousands of students and start your journey to mastery today
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/signup"
                className="inline-flex items-center space-x-2 bg-white text-primary-600 px-8 py-3 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                <span>Get Started Free</span>
                <FaArrowRight />
              </Link>
              <Link
                to="/courses"
                className="inline-flex items-center space-x-2 border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-primary-600 transition-all duration-200"
              >
                <span>Browse Courses</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .fade-in-left {
          animation: fadeInLeft 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .fade-in-right {
          animation: fadeInRight 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>

      {}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <FaChalkboardTeacher className="text-2xl text-primary-500" />
                <span className="font-bold text-xl text-white">EduHub</span>
              </div>
              <p className="text-sm">
                Empowering learners worldwide with quality education and skill development.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-primary-400 transition-colors">Home</Link></li>
                <li><Link to="/courses" className="hover:text-primary-400 transition-colors">Courses</Link></li>
                <li><Link to="/signup" className="hover:text-primary-400 transition-colors">Sign Up</Link></li>
                <li><Link to="/signin" className="hover:text-primary-400 transition-colors">Sign In</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-primary-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary-400 transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-2xl hover:text-primary-400 transition-colors"><FaLinkedin /></a>
                <a href="#" className="text-2xl hover:text-primary-400 transition-colors"><FaTwitter /></a>
                <a href="#" className="text-2xl hover:text-primary-400 transition-colors"><FaGithub /></a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2026 EduHub. All rights reserved. Made with <FaHeart className="inline text-red-500" /> for better education</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default Home;