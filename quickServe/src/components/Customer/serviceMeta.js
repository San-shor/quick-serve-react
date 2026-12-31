import { Car, ChefHat, Leaf, Snowflake, Sparkles, Wrench, Zap } from 'lucide-react';
import ac from '../../assets/services/ac.webp';
import car from '../../assets/services/car.webp';
import cleaning from '../../assets/services/cleaning.webp';
import cooker from '../../assets/services/cooker.webp';
import electrician from '../../assets/services/electrician.webp';
import garden from '../../assets/services/garden.webp';
import plumbing from '../../assets/services/plumbing.webp';

// Photo, icon and customer-friendly name for each service in the database
const META = [
  { match: /clean/i, label: 'Cleaning', icon: Sparkles, image: cleaning, text: 'Homes, kitchens, bathrooms and windows' },
  { match: /plumb/i, label: 'Plumbing', icon: Wrench, image: plumbing, text: 'Leaks, pipes and bathroom fittings' },
  { match: /electric/i, label: 'Electrician', icon: Zap, image: electrician, text: 'Switches, wiring and circuit breakers' },
  { match: /\bcar\b/i, label: 'Car servicing', icon: Car, image: car, text: 'Car wash, battery and car AC' },
  { match: /\bac\b/i, label: 'AC servicing', icon: Snowflake, image: ac, text: 'Installation, repair and maintenance' },
  { match: /cook/i, label: 'Cooking', icon: ChefHat, image: cooker, text: 'Daily meals and party catering' },
  { match: /garden/i, label: 'Gardening', icon: Leaf, image: garden, text: 'Plants, lawns and garden care' },
];

export const getServiceMeta = (name = '') =>
  META.find((item) => item.match.test(name)) || {
    label: name,
    icon: Wrench,
    image: plumbing,
    text: 'Help from a verified worker',
  };

export const formatPrice = (value) =>
  `৳${Number(value || 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;

export const workersPath = (serviceName) =>
  `/customer/manage-workers?service=${encodeURIComponent(serviceName)}`;
