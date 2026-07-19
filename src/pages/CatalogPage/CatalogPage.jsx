import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { X } from 'lucide-react';
import { toast } from 'react-toastify';
import Button from '../../components/Button/Button.jsx';
import CamperCard from '../../components/CamperCard/CamperCard.jsx';
import FilterPanel from '../../components/FilterPanel/FilterPanel.jsx';
import Loader from '../../components/Loader/Loader.jsx';
import PageMeta from '../../components/PageMeta/PageMeta.jsx';
import {
  selectCampers,
  selectIsLoading,
  selectPage,
  selectTotal,
} from '../../redux/campers/selectors.js';
import { fetchCampers } from '../../redux/campers/operations.js';
import { selectFilters } from '../../redux/filters/selectors.js';
import { resetFilters } from '../../redux/filters/slice.js';
import css from './CatalogPage.module.css';

const emptyFilters = {
  location: '',
  form: '',
  equipment: {
    AC: false,
    kitchen: false,
    bathroom: false,
    TV: false,
    radio: false,
    refrigerator: false,
    microwave: false,
    gas: false,
    water: false,
  },
};

export default function CatalogPage() {
  const dispatch = useDispatch();
  const campers = useSelector(selectCampers);
  const total = useSelector(selectTotal);
  const page = useSelector(selectPage);
  const filters = useSelector(selectFilters);
  const isLoading = useSelector(selectIsLoading);
  const [appliedFilters, setAppliedFilters] = useState(emptyFilters);
  const hasActiveFilters =
    filters.location.trim() ||
    filters.form ||
    Object.values(filters.equipment).some(Boolean);

  useEffect(() => {
    dispatch(fetchCampers({ filters: emptyFilters, page: 1, replace: true }));
  }, [dispatch]);

  const handleSearch = () => {
    if (!hasActiveFilters) {
      toast.info('Please select at least one filter.');
      return;
    }

    setAppliedFilters(filters);
    dispatch(fetchCampers({ filters, page: 1, replace: true }));
  };

  const handleLoadMore = () => {
    dispatch(
      fetchCampers({ filters: appliedFilters, page: page + 1, replace: false }),
    );
  };

  const handleClearFilters = () => {
    dispatch(resetFilters());
    setAppliedFilters(emptyFilters);
    dispatch(fetchCampers({ filters: emptyFilters, page: 1, replace: true }));
  };

  const handleViewAll = () => {
    dispatch(resetFilters());
    dispatch(fetchCampers({ filters: emptyFilters, page: 1, replace: true }));
  };

  const hasMore = campers.length < total;

  return (
    <>
      <PageMeta title="Catalog" />
      <div className={css.page}>
        <div className="container">
          <div className={css.layout}>
            <FilterPanel onReset={handleClearFilters} onSubmit={handleSearch} />
            <section className={css.catalog}>
              <div className={css.list}>
                {campers.map((camper) => (
                  <CamperCard camper={camper} key={camper.id} />
                ))}
              </div>
              {isLoading && <Loader />}
              {!isLoading && campers.length === 0 && (
                <div className={css.emptyBackdrop}>
                  <div className={css.emptyState}>
                    <img
                      className={css.emptyImage}
                      src="/catalog-empty.png"
                      alt=""
                      aria-hidden="true"
                    />
                    <div className={css.emptyText}>
                      <h2>No campers found</h2>
                      <p>
                        We could not find any campers that match your filters.
                        <br />
                        Try adjusting your search or clearing some filters.
                      </p>
                    </div>
                    <div className={css.emptyActions}>
                      <button
                        className={css.clearButton}
                        type="button"
                        onClick={handleClearFilters}
                      >
                        <X size={24} />
                        Clear filters
                      </button>
                      <button
                        className={css.viewAllButton}
                        type="button"
                        onClick={handleViewAll}
                      >
                        View all campers
                      </button>
                    </div>
                  </div>
                </div>
              )}
              {hasMore && !isLoading && (
                <Button
                  variant="outline"
                  className={css.loadMore}
                  onClick={handleLoadMore}
                >
                  Load more
                </Button>
              )}
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
