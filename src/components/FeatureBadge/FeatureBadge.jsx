import {
  AirVent,
  Bath,
  Caravan,
  Cog,
  CookingPot,
  Droplets,
  Flame,
  Fuel,
  Microwave,
  Radio,
  Snowflake,
  Truck,
  Tv,
  Wind,
} from 'lucide-react';
import css from './FeatureBadge.module.css';

const iconByFeature = {
  Petrol: Fuel,
  Diesel: Fuel,
  Hybrid: Fuel,
  Automatic: Cog,
  Manual: Cog,
  AC: Wind,
  Bathroom: Bath,
  Kitchen: CookingPot,
  TV: Tv,
  Radio,
  Refrigerator: Snowflake,
  Microwave,
  Gas: Flame,
  Water: Droplets,
  'Panel truck': Truck,
  'Fully Integrated': Caravan,
  Alcove: Caravan,
};

export default function FeatureBadge({ children, showIcon = true }) {
  const Icon = iconByFeature[children];

  return (
    <span className={css.badge}>
      {showIcon && Icon && (
        <Icon className={css.icon} size={20} aria-hidden="true" />
      )}
      {children}
    </span>
  );
}
