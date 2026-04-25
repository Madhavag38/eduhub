import toast from 'react-hot-toast';

// Simple mock payment function with confirmation dialog
export const processMockPayment = (course, onSuccess) => {
  // Show a simple confirmation dialog
  const confirm = window.confirm(
    `💰 MOCK PAYMENT DEMO\n\n` +
    `Course: ${course.title}\n` +
    `Amount: ₹${course.price}\n\n` +
    `This is a demo payment. No real money will be charged.\n` +
    `Click OK to complete your purchase.`
  );
  
  if (confirm) {
    // Show loading toast
    toast.loading('Processing payment...', { id: 'mock-payment' });
    
    // Simulate payment processing delay
    setTimeout(() => {
      // Store in localStorage for mock testing
      const purchasedCourses = JSON.parse(localStorage.getItem('mockPurchasedCourses') || '[]');
      if (!purchasedCourses.includes(course._id)) {
        purchasedCourses.push(course._id);
        localStorage.setItem('mockPurchasedCourses', JSON.stringify(purchasedCourses));
        console.log('Course saved to localStorage:', course._id);
        console.log('All mock purchases:', purchasedCourses);
      }
      
      // Success message
      toast.success(`✓ Course "${course.title}" purchased successfully!`, { id: 'mock-payment' });
      
      // Call success callback
      onSuccess();
    }, 1500);
  } else {
    toast.error('Purchase cancelled');
  }
};

// Get mock purchased course IDs
export const getMockPurchasedCourses = () => {
  const purchased = JSON.parse(localStorage.getItem('mockPurchasedCourses') || '[]');
  console.log('Getting mock purchases from localStorage:', purchased);
  return purchased;
};

// Check if a course is purchased (mock)
export const isMockPurchased = (courseId) => {
  const purchased = getMockPurchasedCourses();
  return purchased.includes(courseId);
};

// Clear all mock purchases (for testing)
export const clearMockPurchases = () => {
  localStorage.removeItem('mockPurchasedCourses');
  toast.success('All mock purchases cleared!');
};