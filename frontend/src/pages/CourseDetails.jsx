import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getAllCourses, purchaseCourse, getUserPurchases } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { 
  FaPlay, FaBook, FaClock, FaUser, FaRupeeSign, 
  FaShoppingCart, FaCheckCircle, FaStar, FaShare,
  FaDownload, FaMobile, FaTrophy, FaUsers, FaArrowLeft,
  FaCertificate, FaInfinity, FaVideo
} from 'react-icons/fa';
import LoadingSpinner from '../components/LoadingSpinner';
const CourseDetails = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, userType } = useAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isPurchased, setIsPurchased] = useState(false);
  const [purchasing, setPurchasing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  useEffect(() => {
    fetchCourseDetails();
    if (isAuthenticated && userType === 'user') {
      checkIfPurchased();
    }
  }, [courseId, isAuthenticated]);
  const fetchCourseDetails = async () => {
    try {
      const response = await getAllCourses();
      const foundCourse = response.data.courses.find(c => c._id === courseId);
      if (foundCourse) {
        setCourse(foundCourse);
      } else {
        toast.error('Course not found');
        navigate('/courses');
      }
    } catch (error) {
      toast.error('Failed to load course');
    } finally {
      setLoading(false);
    }
  };
  const checkIfPurchased = async () => {
    try {
      const response = await getUserPurchases();
      const purchased = response.data.purchase?.some(p => p.courseId === courseId);
      setIsPurchased(purchased);
    } catch (error) {
      console.error('Failed to check purchase status');
    }
  };
  const handlePurchase = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to purchase this course');
      navigate('/signin');
      return;
    }
    setPurchasing(true);
    try {
      const response = await purchaseCourse(courseId);
      if (response.data.message || response.data.msg) {
        toast.success('Course purchased successfully!');
        setIsPurchased(true);
      }
    } catch (error) {
      console.error('Purchase error:', error);
      toast.error(error.response?.data?.msg || 'Purchase failed');
    } finally {
      setPurchasing(false);
    }
  };
  if (loading) return <LoadingSpinner />;
  if (!course) return null;
  const curriculum = [
    { id: 1, title: 'Introduction to the Course', duration: '15 min', isFree: true, isCompleted: false },
    { id: 2, title: 'Getting Started with Basics', duration: '25 min', isFree: true, isCompleted: false },
    { id: 3, title: 'Advanced Concepts Explained', duration: '45 min', isFree: false, isCompleted: false },
    { id: 4, title: 'Practical Projects - Part 1', duration: '60 min', isFree: false, isCompleted: false },
    { id: 5, title: 'Practical Projects - Part 2', duration: '55 min', isFree: false, isCompleted: false },
    { id: 6, title: 'Best Practices and Tips', duration: '30 min', isFree: false, isCompleted: false },
    { id: 7, title: 'Final Assessment and Quiz', duration: '40 min', isFree: false, isCompleted: false },
    { id: 8, title: 'Certificate and Next Steps', duration: '20 min', isFree: false, isCompleted: false },
  ];
  const learningOutcomes = [
    'Master the core concepts and fundamentals',
    'Build real-world projects from scratch',
    'Understand best practices and industry standards',
    'Learn debugging and problem-solving techniques',
    'Get ready for advanced topics and certifications'
  ];
  const requirements = [
    'Basic computer knowledge',
    'No prior experience required',
    'Willingness to learn and practice',
    'Computer with internet connection'
  ];
  const targetAudience = [
    'Beginners who want to learn from scratch',
    'Intermediate learners looking to advance skills',
    'Professionals seeking to upgrade knowledge',
    'Students preparing for careers in tech'
  ];
  const reviews = [
    { 
      id: 1, 
      user: 'John Doe', 
      rating: 5, 
      comment: 'Excellent course! Very well structured and easy to follow. The instructor explains concepts clearly.', 
      date: '2024-03-15',
      avatar: 'JD'
    },
    { 
      id: 2, 
      user: 'Sarah Johnson', 
      rating: 5, 
      comment: 'This course exceeded my expectations. Great content and practical examples.', 
      date: '2024-03-12',
      avatar: 'SJ'
    },
    { 
      id: 3, 
      user: 'Michael Chen', 
      rating: 4, 
      comment: 'Very comprehensive course. Would recommend to anyone starting out.', 
      date: '2024-03-10',
      avatar: 'MC'
    },
    { 
      id: 4, 
      user: 'Emma Wilson', 
      rating: 5, 
      comment: 'Amazing instructor! The projects were very helpful for understanding real-world applications.', 
      date: '2024-03-08',
      avatar: 'EW'
    },
  ];
  const totalDuration = curriculum.reduce((total, lesson) => {
    const minutes = parseInt(lesson.duration);
    return total + minutes;
  }, 0);
  const totalHours = Math.floor(totalDuration / 60);
  const totalMinutes = totalDuration % 60;
  const durationString = totalHours > 0 
    ? `${totalHours} hr ${totalMinutes} min` 
    : `${totalMinutes} min`;
  const averageRating = (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1);
  const totalReviews = reviews.length;
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
        >
          <FaArrowLeft />
          <span>Back</span>
        </button>
      </div>
      {}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-2">
              {/* Breadcrumb */}
              <div className="text-sm text-primary-100 mb-4">
                <span className="cursor-pointer hover:text-white" onClick={() => navigate('/')}>Home</span>
                {' > '}
                <span className="cursor-pointer hover:text-white" onClick={() => navigate('/courses')}>Courses</span>
                {' > '}
                <span className="text-white truncate">{course.title}</span>
              </div>              
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-lg text-primary-100 mb-6 leading-relaxed">{course.description}</p>              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full">
                  <FaStar className="text-yellow-400" />
                  <span className="font-semibold">{averageRating}</span>
                  <span className="text-sm">({totalReviews} ratings)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaUsers />
                  <span>1,500+ students</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaBook />
                  <span>{curriculum.length} lessons</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaClock />
                  <span>{durationString}</span>
                </div>
              </div>              
              <div className="flex flex-wrap items-center gap-4">
                <div className="text-3xl font-bold">
                  <FaRupeeSign className="inline mr-1" />
                  {course.price}
                </div>
                {isPurchased ? (
                  <button 
                    onClick={() => navigate('/my-courses')}
                    className="bg-green-500 text-white px-6 py-2 rounded-lg flex items-center space-x-2 hover:bg-green-600 transition-all"
                  >
                    <FaCheckCircle />
                    <span>Go to Course</span>
                  </button>
                ) : (
                  <button
                    onClick={handlePurchase}
                    disabled={purchasing}
                    className="bg-white text-primary-600 px-6 py-2 rounded-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
                  >
                    <FaShoppingCart />
                    <span>{purchasing ? 'Processing...' : 'Enroll Now'}</span>
                  </button>
                )}
              </div>
            </div>            
            <div className="relative">
              <img
                src={course.imageurl || 'https://via.placeholder.com/400x300?text=Course+Image'}
                alt={course.title}
                className="rounded-lg shadow-2xl w-full"
              />
              {!isPurchased && (
                <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg flex items-center justify-center">
                  <button className="bg-white text-primary-600 px-4 py-2 rounded-full font-semibold flex items-center space-x-2 hover:scale-105 transition-all">
                    <FaPlay />
                    <span>Preview</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap border-b border-gray-200 dark:border-gray-700 mb-8 gap-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === 'overview'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('curriculum')}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === 'curriculum'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
            }`}
          >
            Curriculum
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === 'reviews'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
            }`}
          >
            Reviews ({totalReviews})
          </button>
        </div>
        {}
        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">What You'll Learn</h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {learningOutcomes.map((outcome, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                      <span className="text-gray-600 dark:text-gray-300">{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
              {}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Description</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {course.description}
                </p>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mt-4">
                  This comprehensive course is designed to take you from beginner to proficient level. 
                  You'll learn through hands-on projects and real-world examples. Each concept is explained 
                  clearly with practical demonstrations.
                </p>
              </div>
              {}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Requirements</h2>
                <ul className="space-y-2">
                  {requirements.map((req, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <FaCheckCircle className="text-primary-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-600 dark:text-gray-300">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Who This Course Is For</h2>
                <ul className="space-y-2">
                  {targetAudience.map((audience, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <FaUsers className="text-primary-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-600 dark:text-gray-300">{audience}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {}
            <div>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 sticky top-20">
                <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">This Course Includes</h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <FaVideo className="text-primary-600" />
                    <span>{curriculum.length} on-demand videos</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <FaDownload className="text-primary-600" />
                    <span>Downloadable resources</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <FaMobile className="text-primary-600" />
                    <span>Access on mobile and TV</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <FaInfinity className="text-primary-600" />
                    <span>Full lifetime access</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <FaCertificate className="text-primary-600" />
                    <span>Certificate of completion</span>
                  </li>
                </ul>
                
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={isPurchased ? () => navigate('/my-courses') : handlePurchase}
                    disabled={purchasing}
                    className="w-full btn-primary flex items-center justify-center space-x-2"
                  >
                    {isPurchased ? (
                      <>
                        <FaCheckCircle />
                        <span>Access Course</span>
                      </>
                    ) : (
                      <>
                        <FaShoppingCart />
                        <span>{purchasing ? 'Processing...' : 'Enroll Now'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        {}
        {activeTab === 'curriculum' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Course Curriculum</h2>
              <div className="text-sm text-gray-500">
                {curriculum.length} lessons • {durationString}
              </div>
            </div>            
            <div className="space-y-3">
              {curriculum.map((lesson, index) => (
                <div 
                  key={lesson.id} 
                  className={`flex items-center justify-between p-4 rounded-lg transition-all ${
                    isPurchased || lesson.isFree
                      ? 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer'
                      : 'bg-gray-50 dark:bg-gray-700 opacity-75'
                  }`}
                  onClick={() => {
                    if (isPurchased || lesson.isFree) {
                      toast.success(`Playing: ${lesson.title}`);
                    } else {
                      toast.error('Purchase this course to access all lessons');
                    }
                  }}
                >
                  <div className="flex items-center space-x-3 flex-1">
                    <span className="text-primary-600 font-semibold w-8">{String(index + 1).padStart(2, '0')}</span>
                    <FaPlay className="text-primary-600" />
                    <span className="font-medium">{lesson.title}</span>
                    {lesson.isFree && (
                      <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">Free Preview</span>
                    )}
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-gray-500 text-sm">{lesson.duration}</span>
                    {(isPurchased || lesson.isFree) && (
                      <FaPlay className="text-primary-600 text-sm" />
                    )}
                  </div>
                </div>
              ))}
            </div>            
            {!isPurchased && (
              <div className="mt-6 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg text-center">
                <p className="text-gray-600 dark:text-gray-300 mb-3">
                  🎓 Enroll now to access all {curriculum.length} lessons!
                </p>
                <button
                  onClick={handlePurchase}
                  disabled={purchasing}
                  className="btn-primary"
                >
                  Enroll Now
                </button>
              </div>
            )}
          </div>
        )}
        {}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            {/* Rating Summary */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="text-center md:text-left mb-4 md:mb-0">
                  <div className="text-5xl font-bold text-gray-800 dark:text-white">{averageRating}</div>
                  <div className="flex items-center justify-center md:justify-start space-x-1 my-2">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={i < Math.floor(averageRating) ? 'text-yellow-400' : 'text-gray-300'} 
                        size={20}
                      />
                    ))}
                  </div>
                  <div className="text-gray-500">Course Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-800 dark:text-white">{totalReviews}</div>
                  <div className="text-gray-500">Student Reviews</div>
                </div>
              </div>
            </div>
            {}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Student Reviews</h2>
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-0">
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-primary-600 font-semibold">{review.avatar}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between mb-2">
                          <div>
                            <p className="font-semibold text-gray-800 dark:text-white">{review.user}</p>
                            <div className="flex items-center space-x-1 mt-1">
                              {[...Array(5)].map((_, i) => (
                                <FaStar 
                                  key={i} 
                                  className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'} 
                                  size={12}
                                />
                              ))}
                            </div>
                          </div>
                          <span className="text-sm text-gray-500">{review.date}</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 mt-2">{review.comment}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default CourseDetails;