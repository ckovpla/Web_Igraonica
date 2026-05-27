import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const Rating = ({ value, text }) => {
  const stars = [1, 2, 3, 4, 5].map((i) => (
    <span key={i} style={{ color: '#ffd700' }}>
      {value >= i ? <FaStar /> : value >= i - 0.5 ? <FaStarHalfAlt /> : <FaRegStar />}
    </span>
  ));

  return (
    <div className='d-flex align-items-center gap-1'>
      {stars}
      {text && <span className='text-sub small ms-1'>{text}</span>}
    </div>
  );
};

export default Rating;
