import { BadgeCheck, Moon, Star, Sun } from 'lucide-react';
import { useNavigate } from 'react-router';
import { calculateAverageRating } from '../../utils/util';
import { getServiceMeta } from './serviceMeta';
import WorkerAvatar from './WorkerAvatar';

function SingleWorkerCard({ workerData }) {
  const navigate = useNavigate();

  return (
    <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
      {workerData?.map((worker) => {
        const services = Array.isArray(worker.services) ? worker.services : [];
        const skill = calculateAverageRating(worker.expertise_of_service || []);
        const isNight = worker.shift?.toLowerCase() === 'night';

        return (
          <article
            key={worker.id}
            className='flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-lg hover:shadow-slate-200/70'>
            <div className='flex items-center gap-4'>
              <WorkerAvatar worker={worker} className='h-16 w-16 text-xl' />
              <div className='min-w-0'>
                <h3 className='truncate text-lg font-bold'>{worker.name}</h3>
                {!!worker.nid_verified && (
                  <p className='flex items-center gap-1 text-sm font-medium text-emerald-700'>
                    <BadgeCheck size={16} aria-hidden='true' /> ID verified
                  </p>
                )}
              </div>
            </div>

            <div className='mt-4 flex flex-wrap gap-2'>
              {services.length > 0 ? (
                services.map((service) => (
                  <span
                    key={service.id}
                    className='rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-800'>
                    {getServiceMeta(service.name).label}
                  </span>
                ))
              ) : (
                <span className='text-sm text-slate-500'>No services listed</span>
              )}
            </div>

            <div className='mb-5 mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600'>
              <span className='flex items-center gap-1.5'>
                <Star size={16} className='fill-amber-400 text-amber-400' aria-hidden='true' />
                {worker.total_reviews > 0
                  ? `${Number(worker.average_rating).toFixed(1)} (${worker.total_reviews} reviews)`
                  : `Skill ${skill ? Number(skill).toFixed(1) : '0'}/5`}
              </span>
              <span className='flex items-center gap-1.5 capitalize'>
                {isNight ? <Moon size={16} aria-hidden='true' /> : <Sun size={16} aria-hidden='true' />}
                {worker.shift || 'Any'} shift
              </span>
            </div>

            <div className='mt-auto grid grid-cols-2 gap-3'>
              <button
                type='button'
                onClick={() => navigate(`/customer/worker-profile/${worker.id}`)}
                className='rounded-xl border border-slate-300 py-2.5 font-semibold transition-colors hover:bg-slate-50'>
                Profile
              </button>
              <button
                type='button'
                onClick={() => navigate(`/customer/hire-worker/${worker.id}`)}
                className='rounded-xl bg-blue-700 py-2.5 font-semibold text-white transition-colors hover:bg-blue-800'>
                Hire
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default SingleWorkerCard;
