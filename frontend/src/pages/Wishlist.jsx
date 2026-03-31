import React, { useState, useEffect } from 'react';
import { getWishlist, removeFromWishlist, purchaseCourse, getUserPurchases, getAllCourses } from '../services/api';
import CourseCard from '../components/CourseCard';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { FaHeart } from 'react-icons/fa';
import { Link } from 'react-router-dom';
const Wishlist = () => {
  const [wishlistCourses, setWishlistCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [purchasedCourses, setPurchasedCourses] = useState([]);
  const [purchasing, setPurchasing] = useState({});
  const [updatingWishlist, setUpdatingWishlist] = useState({});
  useEffect(() => {
    fetchWishlist();
    fetchPurchasedCourses();
  }, []);
  const fetchWishlist = async () => {
    try {
      const response = await getWishlist();
      setWishlistCourses(response.data.courses || []);
    } catch (error) {
      console.error('Failed to load wishlist:', error);
      toast.error('Failed to load wishlist');
      setWishlistCourses([]);
    } finally {
      setLoading(false);
    }
  };
  const fetchPurchasedCourses = async () => {
    try {
      const response = await getUserPurchases();
      const purchasedIds = response.data.purchase?.map(p => p.courseId) || [];
      setPurchasedCourses(purchasedIds);
    } catch (error) {
      console.error('Failed to fetch purchases:', error);
      setPurchasedCourses([]);
    }
  };
  const handleRemoveFromWishlist = async (courseId) => {
    setUpdatingWishlist(prev => ({ ...prev, [courseId]: true }));
    try {
      await removeFromWishlist(courseId);
      setWishlistCourses(wishlistCourses.filter(course => course._id !== courseId));
      toast.success('Removed from wishlist');
    } catch (error) {
      console.error('Remove from wishlist error:', error);
      toast.error('Failed to remove from wishlist');
    } finally {
      setUpdatingWishlist(prev => ({ ...prev, [courseId]: false }));
    }
  };
  const handlePurchase = async (courseId) => {
    setPurchasing(prev => ({ ...prev, [courseId]: true }));
    try {
      const response = await purchaseCourse(courseId);
      if (response.data.message || response.data.msg) {
        toast.success('Course purchased successfully!');
        await fetchPurchasedCourses();
        await handleRemoveFromWishlist(courseId);
      }
    } catch (error) {
      console.error('Purchase error:', error);
      toast.error(error.response?.data?.msg || 'Purchase failed');
    } finally {
      setPurchasing(prev => ({ ...prev, [courseId]: false }));
    }
  };
  if (loading) return <LoadingSpinner />;
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <div className="flex items-center space-x-3">
          <FaHeart className="text-3xl text-red-500" />
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white">My Wishlist</h1>
        </div>
        <p className="text-lg text-gray-600 dark:text-gray-300 mt-2">
          Courses you've saved for later
        </p>
      </div>
      {wishlistCourses.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <FaHeart className="text-6xl text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">Your wishlist is empty</p>
          <Link to="/courses" className="btn-primary inline-block">
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {wishlistCourses.map((course) => (
            <CourseCard
              key={course._id}
              course={course}
              onPurchase={handlePurchase}
              isPurchased={purchasedCourses.includes(course._id)}
              isInWishlist={true}
              onToggleWishlist={handleRemoveFromWishlist}
              purchasing={purchasing[course._id]}
              updatingWishlist={updatingWishlist[course._id]}
            />
          ))}
        </div>
      )}
    </div>
  );
};
export default Wishlist;