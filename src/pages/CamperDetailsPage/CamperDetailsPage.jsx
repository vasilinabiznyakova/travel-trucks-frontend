import { useEffect, useState } from 'react';
import { Map } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import clsx from 'clsx';
import BookingForm from '../../components/BookingForm/BookingForm.jsx';
import FeatureBadge from '../../components/FeatureBadge/FeatureBadge.jsx';
import Loader from '../../components/Loader/Loader.jsx';
import PageMeta from '../../components/PageMeta/PageMeta.jsx';
import Rating from '../../components/Rating/Rating.jsx';
import { fetchCamperById } from '../../redux/campers/operations.js';
import {
  selectCampersError,
  selectIsDetailsLoading,
  selectSelectedCamper,
} from '../../redux/campers/selectors.js';
import { clearSelectedCamper } from '../../redux/campers/slice.js';
import {
  formatLocation,
  formatPrice,
  getCamperFeatures,
  getVehicleDetails,
} from '../../utils/formatters.js';
import css from './CamperDetailsPage.module.css';

export default function CamperDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const camper = useSelector(selectSelectedCamper);
  const isLoading = useSelector(selectIsDetailsLoading);
  const error = useSelector(selectCampersError);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    dispatch(fetchCamperById(id));

    return () => {
      dispatch(clearSelectedCamper());
    };
  }, [dispatch, id]);

  useEffect(() => {
    setActiveIndex(0);
  }, [id]);

  if (isLoading) {
    return (
      <>
        <PageMeta title="Camper details" />
        <Loader />
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageMeta title="Camper details" />
        <p className={css.message}>{error}</p>
      </>
    );
  }

  if (!camper) {
    return <PageMeta title="Camper details" />;
  }

  const images = camper.gallery ?? [];
  const activeImage = images[activeIndex]?.original ?? images[0]?.thumb;
  const features = getCamperFeatures(camper);
  const details = getVehicleDetails(camper);

  return (
    <div className={css.page}>
      <PageMeta title={camper.name} />
      <div className="container">
        <section className={css.top}>
          <div className={css.gallery}>
            <img className={css.mainImage} src={activeImage} alt={camper.name} />
            <div className={css.thumbs}>
              {images.map((image, index) => (
                <button
                  className={clsx(css.thumb, index === activeIndex && css.active)}
                  type="button"
                  key={image.thumb}
                  onClick={() => setActiveIndex(index)}
                >
                  <img src={image.thumb} alt={`${camper.name} ${index + 1}`} />
                </button>
              ))}
            </div>
          </div>

          <div className={css.info}>
            <div className={css.summary}>
              <h1>{camper.name}</h1>
              <div className={css.meta}>
                <span className={css.reviewLink}>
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
              <p className={css.price}>{formatPrice(camper.price)}</p>
              <p className={css.description}>{camper.description}</p>
            </div>

            <div className={css.detailsCard}>
              <h2>Vehicle details</h2>
              <div className={css.features}>
                {features.map((feature) => (
                  <FeatureBadge key={feature} showIcon={false}>
                    {feature}
                  </FeatureBadge>
                ))}
              </div>
              <dl className={css.detailsList}>
                {details.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className={css.reviewsSection}>
          <h2>Reviews</h2>
          <div className={css.bottom}>
            <div className={css.reviews}>
              {camper.reviews?.map((review) => (
                <article className={css.review} key={review.reviewer_name}>
                  <div className={css.person}>
                    <div className={css.avatar}>
                      {review.reviewer_name.charAt(0)}
                    </div>
                    <div>
                      <h3>{review.reviewer_name}</h3>
                      <Rating value={review.reviewer_rating} />
                    </div>
                  </div>
                  <p>{review.comment}</p>
                </article>
              ))}
            </div>
            <BookingForm />
          </div>
        </section>
      </div>
    </div>
  );
}
