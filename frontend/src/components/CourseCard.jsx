import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaRupeeSign, FaShoppingCart, FaHeart, FaRegHeart } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import { loadRazorpayScript, createOrder, openRazorpayCheckout } from '../services/realPayment';
import { processMockPayment } from '../services/mockPayment';
import toast from 'react-hot-toast';

const CourseCard = ({ 
  course, 
  isPurchased = false, 
  isInWishlist = false, 
  onToggleWishlist,
  onPurchaseSuccess,
  useRealPayment = false  // Set to true when you're ready for real payments
}) => {
  const navigate = useNavigate();
  const { isAuthenticated, userType } = useAuth();
  const [processing, setProcessing] = useState(false);

  const handlePurchase = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to purchase this course');
      navigate('/signin');
      return;
    }
    
    setProcessing(true);
    
    try {
      if (useRealPayment) {
        // Real payment with Razorpay
        const isLoaded = await loadRazorpayScript();
        if (!isLoaded) {
          toast.error('Failed to load payment gateway');
          setProcessing(false);
          return;
        }
        
        const order = await createOrder(course.price, course._id, localStorage.getItem('token'));
        
        // Get user info for prefill
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        
        openRazorpayCheckout(
          order,
          course,
          user,
          () => {
            toast.success('Course purchased successfully!');
            if (onPurchaseSuccess) onPurchaseSuccess(course._id);
            if (isInWishlist && onToggleWishlist) {
              onToggleWishlist(course._id);
            }
          },
          () => {
            console.log('Payment failed or cancelled');
          }
        );
      } else {
        // Mock payment for testing
        processMockPayment(course, () => {
          if (onPurchaseSuccess) onPurchaseSuccess(course._id);
          if (isInWishlist && onToggleWishlist) {
            onToggleWishlist(course._id);
          }
        });
      }
    } catch (error) {
      console.error('Purchase error:', error);
      toast.error(error.message || 'Purchase failed');
    } finally {
      setProcessing(false);
    }
  };

  // Rest of your component remains the same
  const handleCardClick = (e) => {
    if (e.target.closest('button')) return;
    navigate(`/course/${course._id}`);
  };

  return (
    <div 
      className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
      onClick={handleCardClick}
    >
      {/* Same UI as before */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={course.imageurl || 'https://via.placeholder.com/400x300?text=Course+Image'}
          alt={course.title}
          className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
        />
        
        {course.price && (
          <div className="absolute bottom-3 left-3 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
            <FaRupeeSign className="inline mr-1" />
            {course.price}
          </div>
        )}
        
        {isAuthenticated && userType === 'user' && !isPurchased && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (onToggleWishlist) {
                onToggleWishlist(course._id);
              }
            }}
            className="absolute top-3 right-3 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg hover:scale-110 transition-transform z-10"
          >
            {isInWishlist ? (
              <FaHeart className="text-red-500 text-xl" />
            ) : (
              <FaRegHeart className="text-gray-500 dark:text-gray-400 text-xl hover:text-red-500 transition-colors" />
            )}
          </button>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 hover:text-primary-600 dark:hover:text-primary-400 transition-colors line-clamp-2">
          {course.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
          {course.description}
        </p>
        
        <div className="flex items-center justify-between">
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (isPurchased) {
                navigate(`/course/${course._id}`);
              } else {
                handlePurchase();
              }
            }}
            disabled={isPurchased || processing}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              isPurchased
                ? 'bg-green-500 text-white cursor-default'
                : processing
                ? 'bg-gray-400 text-white cursor-wait'
                : 'bg-primary-600 text-white hover:bg-primary-700 transform hover:scale-105'
            }`}
          >
            {processing ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <FaShoppingCart />
                <span>{isPurchased ? 'Purchased' : 'Buy Now'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;