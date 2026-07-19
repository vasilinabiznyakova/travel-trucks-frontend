import { Map, X } from 'lucide-react';
import clsx from 'clsx';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../Button/Button.jsx';
import {
  resetFilters,
  setForm,
  setLocation,
  toggleEquipment,
} from '../../redux/filters/slice.js';
import { selectFilters } from '../../redux/filters/selectors.js';
import css from './FilterPanel.module.css';

const equipmentOptions = [
  ['AC', 'AC'],
  ['kitchen', 'Kitchen'],
  ['bathroom', 'Bathroom'],
  ['TV', 'TV'],
  ['radio', 'Radio'],
  ['refrigerator', 'Refrigerator'],
  ['microwave', 'Microwave'],
  ['gas', 'Gas'],
  ['water', 'Water'],
];

const vehicleTypes = [
  ['panelTruck', 'Panel Van'],
  ['fullyIntegrated', 'Integrated'],
  ['alcove', 'Alcove'],
];

export default function FilterPanel({ onSubmit }) {
  const dispatch = useDispatch();
  const filters = useSelector(selectFilters);
  const hasActiveFilters =
    filters.location.trim() ||
    filters.form ||
    Object.values(filters.equipment).some(Boolean);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <aside className={css.panel}>
      <form onSubmit={handleSubmit}>
        <label className={css.locationLabel} htmlFor="location">
          Location
        </label>
        <div className={css.locationInput}>
          <Map size={20} />
          <input
            id="location"
            type="text"
            value={filters.location}
            placeholder="City"
            onChange={(event) => dispatch(setLocation(event.target.value))}
          />
        </div>

        <p className={css.filtersTitle}>Filters</p>
        <fieldset className={css.group}>
          <legend>Vehicle equipment</legend>
          <div className={css.radioOptions}>
            {equipmentOptions.map(([key, label]) => (
              <button
                className={css.radioOption}
                type="button"
                key={key}
                aria-pressed={filters.equipment[key]}
                onClick={() => dispatch(toggleEquipment(key))}
              >
                <span
                  className={clsx(
                    css.radioMark,
                    filters.equipment[key] && css.radioMarkActive,
                  )}
                  aria-hidden="true"
                />
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className={css.group}>
          <legend>Vehicle type</legend>
          <div className={css.radioOptions}>
            {vehicleTypes.map(([key, label]) => (
              <button
                className={css.radioOption}
                type="button"
                key={key}
                aria-pressed={filters.form === key}
                onClick={() => dispatch(setForm(key))}
              >
                <span
                  className={clsx(
                    css.radioMark,
                    filters.form === key && css.radioMarkActive,
                  )}
                  aria-hidden="true"
                />
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className={css.actions}>
          <Button type="submit" className={css.searchButton}>
            Search
          </Button>
          {hasActiveFilters && (
            <button
              className={css.reset}
              type="button"
              onClick={() => dispatch(resetFilters())}
            >
              <X size={24} />
              Clear filters
            </button>
          )}
        </div>
      </form>
    </aside>
  );
}
