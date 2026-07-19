import { Heart, Map } from 'lucide-react';
import clsx from 'clsx';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../Button/Button.jsx';
import FeatureBadge from '../FeatureBadge/FeatureBadge.jsx';
import { toggleFavorite } from '../../redux/favorites/slice.js';
import { selectFavoriteIds } from '../../redux/favorites/selectors.js';
import {
  formatLocation,
  formatPrice,
  getCamperFeatures,
} from '../../utils/formatters.js';
import css from './CamperCard.module.css';

export default function CamperCard({ camper }) {
  const dispatch = useDispatch();
  const favoriteIds = useSelector(selectFavoriteIds);
  const isFavorite = favoriteIds.includes(camper.id);
  const features = getCamperFeatures(camper).slice(0, 4);

  return (
    <article className={css.card}>
      <img
        className={css.image}
        src={camper.gallery?.[0]?.thumb}
        alt={camper.name}
      />
      <div className={css.content}>
        <div className={css.header}>
          <h2 className={css.title}>{camper.name}</h2>
          <div className={css.priceWrap}>
            <p className={css.price}>{formatPrice(camper.price)}</p>
            <button
              className={clsx(css.favorite, isFavorite && css.favoriteActive)}
              type="button"
              aria-label={
                isFavorite ? 'Remove from favorites' : 'Add to favorites'
              }
              onClick={() => dispatch(toggleFavorite(camper.id))}
            >
              <Heart size={24} fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        <div className={css.meta}>
          <span className={css.reviews}>
            <img
              className={css.star}
              src="/rating-star.svg"
              alt=""
              aria-hidden="true"
            />
            {camper.rating}({camper.reviews?.length ?? 0} Reviews)
          </span>
          <span className={css.location}>
            <Map size={16} />
            {formatLocation(camper.location)}
          </span>
        </div>

        <p className={css.description}>{camper.description}</p>

        <div className={css.features}>
          {features.map((feature) => (
            <FeatureBadge key={feature}>{feature}</FeatureBadge>
          ))}
        </div>

        <Button
          as="a"
          className={css.more}
          href={`/catalog/${camper.id}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Show more
        </Button>
      </div>
    </article>
  );
}
