import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  getAllCourses, 
  getUserPurchases,
  getWishlist,
  addToWishlist,
  removeFromWishlist
} from '../services/api';
import { processMockPayment } from '../services/mockPayment';
import CourseCard from '../components/CourseCard';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { FaSearch, FaFilter } from 'react-icons/fa';

const Courses = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [purchasedCourses, setPurchasedCourses] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [purchasing, setPurchasing] = useState({});
  const [updatingWishlist, setUpdatingWishlist] = useState({});
  const { isAuthenticated, userType } = useAuth();
  
  // Filter states
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchCourses();
    if (isAuthenticated && userType === 'user') {
      fetchPurchasedCourses();
      fetchWishlist();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    applyFiltersAndSort();
  }, [searchTerm, priceRange, sortBy, courses]);

  const fetchCourses = async () => {
    try {
      const response = await getAllCourses();
      setCourses(response.data.courses || []);
    } catch (error) {
      console.error('Failed to fetch courses:', error);
      toast.error('Failed to fetch courses');
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchPurchasedCourses = async () => {
    try {
      const response = await getUserPurchases();
      const purchasedIds = response.data.purchase?.map(p => p.courseId) || [];
      
      // Also check mock purchased courses from localStorage
      const mockPurchased = JSON.parse(localStorage.getItem('mockPurchasedCourses') || '[]');
      const allPurchasedIds = [...new Set([...purchasedIds, ...mockPurchased])];
      
      setPurchasedCourses(allPurchasedIds);
    } catch (error) {
      console.error('Failed to fetch purchases:', error);
      // Still check mock purchases
      const mockPurchased = JSON.parse(localStorage.getItem('mockPurchasedCourses') || '[]');
      setPurchasedCourses(mockPurchased);
    }
  };

  const fetchWishlist = async () => {
    try {
      const response = await getWishlist();
      const wishlistData = response.data.courses || [];
      const ids = wishlistData.map(course => course._id);
      setWishlistIds(ids);
    } catch (error) {
      console.error('Failed to fetch wishlist:', error);
      setWishlistIds([]);
    }
  };

  const handleToggleWishlist = async (courseId) => {
    if (!isAuthenticated) {
      toast.error('Please login to add courses to wishlist');
      return;
    }

    setUpdatingWishlist(prev => ({ ...prev, [courseId]: true }));
    
    try {
      if (wishlistIds.includes(courseId)) {
        await removeFromWishlist(courseId);
        setWishlistIds(wishlistIds.filter(id => id !== courseId));
        toast.success('Removed from wishlist');
      } else {
        await addToWishlist(courseId);
        setWishlistIds([...wishlistIds, courseId]);
        toast.success('Added to wishlist');
      }
    } catch (error) {
      console.error('Wishlist error:', error);
      toast.error(error.response?.data?.msg || 'Failed to update wishlist');
    } finally {
      setUpdatingWishlist(prev => ({ ...prev, [courseId]: false }));
    }
  };

  const applyFiltersAndSort = () => {
    let filtered = [...courses];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Price filter
    if (priceRange !== 'all') {
      filtered = filtered.filter(course => {
        if (priceRange === '0-500') {
          return course.price >= 0 && course.price <= 500;
        } else if (priceRange === '500-1000') {
          return course.price > 500 && course.price <= 1000;
        } else if (priceRange === '1000-2000') {
          return course.price > 1000 && course.price <= 2000;
        } else if (priceRange === '2000-plus') {
          return course.price > 2000;
        }
        return true;
      });
    }

    // Sort
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    }

    setFilteredCourses(filtered);
  };

  // Mock purchase handler - uses mock payment
  const handlePurchase = async (courseId) => {
    if (!isAuthenticated) {
      toast.error('Please login to purchase this course');
      return;
    }
    
    setPurchasing(prev => ({ ...prev, [courseId]: true }));
    
    // Find the course object
    const course = courses.find(c => c._id === courseId);
    
    // Use mock payment system
    processMockPayment(course, () => {
      // Success callback
      handlePurchaseSuccess(courseId);
    });
    
    setPurchasing(prev => ({ ...prev, [courseId]: false }));
  };

  // Purchase success handler - refreshes purchased courses and removes from wishlist
  const handlePurchaseSuccess = (courseId) => {
    // Refresh purchased courses list
    fetchPurchasedCourses();
    
    // Remove from wishlist if present
    if (wishlistIds.includes(courseId)) {
      setWishlistIds(wishlistIds.filter(id => id !== courseId));
      // Also remove from backend wishlist
      removeFromWishlist(courseId).catch(console.error);
    }
    
    // Show success message with link to My Courses
    toast.success(
      <div>
        Course purchased successfully!
        <button 
          onClick={() => navigate('/my-courses')}
          className="ml-2 text-blue-500 underline"
        >
          Go to My Courses
        </button>
      </div>,
      { duration: 5000 }
    );
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">Available Courses</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Discover our curated collection of courses designed to help you grow
        </p>
      </div>
      
      {/* Search and Filters */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          
          {/* Filter Toggle Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <FaFilter />
            <span>Filters</span>
          </button>
        </div>
        
        {/* Filter Panel */}
        {showFilters && (
          <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md animate-fade-in">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Price Range
                </label>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Prices</option>
                  <option value="0-500">Under ₹500</option>
                  <option value="500-1000">₹500 - ₹1000</option>
                  <option value="1000-2000">₹1000 - ₹2000</option>
                  <option value="2000-plus">₹2000+</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="input-field"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Results Count */}
      <div className="mb-4 text-gray-600 dark:text-gray-400">
        Found {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''}
      </div>
      
      {/* Courses Grid */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
            {courses.length === 0 ? 'No courses available yet.' : 'No courses found matching your criteria'}
          </p>
          {courses.length === 0 && (
            <div>
              <p className="text-gray-500 mb-4">Please add some courses as admin first.</p>
              <a href="/admin/signin" className="btn-primary inline-block">
                Go to Admin Panel
              </a>
            </div>
          )}
          {courses.length > 0 && (
            <button
              onClick={() => {
                setSearchTerm('');
                setPriceRange('all');
                setSortBy('newest');
              }}
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              Clear all filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course._id}
              course={course}
              onPurchase={handlePurchase}
              onPurchaseSuccess={handlePurchaseSuccess}
              isPurchased={purchasedCourses.includes(course._id)}
              isInWishlist={wishlistIds.includes(course._id)}
              onToggleWishlist={handleToggleWishlist}
              purchasing={purchasing[course._id]}
              updatingWishlist={updatingWishlist[course._id]}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Courses;