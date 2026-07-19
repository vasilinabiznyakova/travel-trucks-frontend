import css from './Rating.module.css';

export default function Rating({ value = 0, showNumber = false }) {
  const rounded = Math.round(Number(value));

  return (
    <span className={css.rating} aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <img
          className={index < rounded ? css.active : css.inactive}
          src="/rating-star.svg"
          alt=""
          aria-hidden="true"
          key={index}
        />
      ))}
      {showNumber && <span className={css.number}>{value}</span>}
    </span>
  );
}
