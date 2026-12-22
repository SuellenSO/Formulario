import {
  BsFillEmojiHeartEyesFill,
  BsFillEmojiSmileFill,
  BsFillEmojiNeutralFill,
  BsFillEmojiFrownFill,
} from "react-icons/bs";

import "./ReviewList.css";

const ratings = {
  unsatisfied: { icon: <BsFillEmojiFrownFill />, label: "Insatisfeito" },
  neutral: { icon: <BsFillEmojiNeutralFill />, label: "Poderia ser melhor" },
  satisfied: { icon: <BsFillEmojiSmileFill />, label: "Satisfeito" },
  very_satisfied: { icon: <BsFillEmojiHeartEyesFill />, label: "Muito satisfeito" },
};

const ReviewList = ({ reviews }) => {
  if (reviews.length === 0) return null;

  return (
    <div className="review-list">
      <h3>Avaliações</h3>
      {reviews.map((item) => (
        <div className="review-card" key={item.id}>
          <strong>{item.name}</strong>
          <p className="review-rating">
            {ratings[item.review].icon} {ratings[item.review].label}
          </p>
          <p>{item.comment}</p>
        </div>
      ))}
    </div>
  );
};

export default ReviewList;