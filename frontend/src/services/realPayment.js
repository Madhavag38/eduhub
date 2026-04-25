import toast from 'react-hot-toast';

// Load Razorpay script
export const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

// Create order via backend
export const createOrder = async (amount, courseId, token) => {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/payment/create-order`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ amount, courseId })
  });
  
  const data = await response.json();
  if (!response.ok) throw new Error(data.msg || 'Failed to create order');
  return data;
};

// Verify payment
export const verifyPayment = async (paymentData, token) => {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/payment/verify-payment`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(paymentData)
  });
  
  const data = await response.json();
  if (!response.ok) throw new Error(data.msg || 'Payment verification failed');
  return data;
};

// Open Razorpay checkout
export const openRazorpayCheckout = (order, course, user, onSuccess, onFailure) => {
  const options = {
    key: order.keyId,
    amount: order.amount,
    currency: order.currency,
    name: 'EduHub',
    description: `Purchase: ${course.title}`,
    image: 'https://your-logo-url.com/logo.png',
    order_id: order.id,
    handler: async (response) => {
      try {
        const verification = await verifyPayment({
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
          courseId: course._id
        }, localStorage.getItem('token'));
        
        if (verification.success) {
          toast.success('Payment successful! Course added to your library.');
          onSuccess();
        } else {
          toast.error('Payment verification failed');
          onFailure();
        }
      } catch (error) {
        console.error('Verification error:', error);
        toast.error(error.message || 'Payment verification failed');
        onFailure();
      }
    },
    prefill: {
      name: user?.name || '',
      email: user?.email || '',
    },
    theme: {
      color: '#2563eb',
    },
    modal: {
      ondismiss: () => {
        toast.error('Payment cancelled');
        onFailure();
      }
    }
  };
  
  const razorpay = new window.Razorpay(options);
  razorpay.open();
};