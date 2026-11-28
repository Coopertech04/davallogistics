import { Link } from 'react-router-dom';
import { type LucideIcon } from 'lucide-react';

/**
 * Reusable vehicle card scaffold. Currently unused (fleet is dormant),
 * but provided so future gallery expansion is a matter of mapping data
 * to this component.
 */
export interface VehicleCardData {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  imageUrl?: string;
  icon: LucideIcon;
}

export default function VehicleCard({ data }: { data: VehicleCardData }) {
  const { name, category, description, features, icon: Icon } = data;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-cool-grey bg-white shadow-card hover:shadow-card-hover transition-shadow">
      <div className="aspect-[16/10] w-full bg-cool-grey" />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-brand">
          <Icon className="h-5 w-5" />
          <span className="text-xs font-semibold uppercase tracking-wider">{category}</span>
        </div>
        <h3 className="mt-2 font-heading text-lg font-bold text-navy">{name}</h3>
        <p className="mt-2 flex-1 text-sm text-charcoal/70 leading-relaxed">{description}</p>
        <ul className="mt-4 space-y-1.5 text-sm text-charcoal/60">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              {f}
            </li>
          ))}
        </ul>
        <Link
          to="/enquiry"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover"
        >
          Enquire about this vehicle
        </Link>
      </div>
    </article>
  );
}
