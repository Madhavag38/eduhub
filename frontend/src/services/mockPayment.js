import toast from 'react-hot-toast';
export const processMockPayment = (course, onSuccess) => {
  const confirm = window.confirm(
    `💰 MOCK PAYMENT DEMO\n\n` +
    `Course: ${course.title}\n` +
    `Amount: ₹${course.price}\n\n` +
    `This is a demo payment. No real money will be charged.\n` +
    `Click OK to complete your purchase.`
  );
  if (confirm) {
    toast.loading('Processing payment...', { id: 'mock-payment' });
    setTimeout(() => {
      const purchasedCourses = JSON.parse(localStorage.getItem('mockPurchasedCourses') || '[]');
      if (!purchasedCourses.includes(course._id)) {
        purchasedCourses.push(course._id);
        localStorage.setItem('mockPurchasedCourses', JSON.stringify(purchasedCourses));
      }
      toast.success(`✓ Course "${course.title}" purchased successfully!`, { id: 'mock-payment' });
      onSuccess();
    }, 1500);
  } else {
    toast.error('Purchase cancelled');
  }
};
export const getMockPurchasedCourses = () => {
  return JSON.parse(localStorage.getItem('mockPurchasedCourses') || '[]');
};
export const isMockPurchased = (courseId) => {
  const purchased = getMockPurchasedCourses();
  return purchased.includes(courseId);
};
export const clearMockPurchases = () => {
  localStorage.removeItem('mockPurchasedCourses');
  toast.success('All mock purchases cleared!');
};