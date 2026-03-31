import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
const RatingStars = ({ rating, onRate, readonly = false }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars.push(<FaStar key={i} className="text-yellow-400 cursor-pointer" onClick={() => !readonly && onRate(i)} />);
    } else if (i - 0.5 === rating) {
      stars.push(<FaStarHalfAlt key={i} className="text-yellow-400 cursor-pointer" onClick={() => !readonly && onRate(i)} />);
    } else {
      stars.push(<FaRegStar key={i} className="text-yellow-400 cursor-pointer" onClick={() => !readonly && onRate(i)} />);
    }
  }
  return <div className="flex space-x-1">{stars}</div>;
};
export default RatingStars;