import { BadgeCheck, Mail, Moon, Phone, Star, Sun } from 'lucide-react';
import React, { use } from 'react';
import { Link, useLocation } from 'react-router';
import { AuthContext } from '../../Context/AuthContext';
import { getServiceMeta } from '../serviceMeta';
import WorkerAvatar from '../WorkerAvatar';

const parseExpertise = (value) => {
  if (Array.isArray(value)) return value;
  try {
    return JSON.parse(value || '[]');
  } catch {
    return [];
  }
};

const WorkerDetailsCard = ({ worker, workerShift, services, action }) => {
  const { isAuthenticated } = use(AuthContext);
  const location = useLocation();
  const totalReviews = worker?.total_reviews || 0;
  const expertise = parseExpertise(worker.expertise_of_service);
  const isNight = workerShift === 'night';

  return (
    <section aria-label='Worker Details' className='mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white'>
      <div className='flex flex-col gap-5 bg-[#eaf1fb] p-6 sm:flex-row sm:items-center'>
        <WorkerAvatar worker={worker} className='h-24 w-24 text-3xl' />
        <div className='flex-1'>
          <h2 className='text-2xl font-extrabold'>{worker.name}</h2>
          <div className='mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-700'>
            {!!worker.nid_verified && (
              <span className='flex items-center gap-1.5 text-emerald-800'>
                <BadgeCheck size={17} aria-hidden='true' /> ID verified
              </span>
            )}
            <span className='flex items-center gap-1.5'>
              <Star size={17} className='fill-amber-400 text-amber-400' aria-hidden='true' />
              {totalReviews > 0
                ? `${Number(worker.average_rating).toFixed(1)} (${totalReviews} review${totalReviews > 1 ? 's' : ''})`
                : 'No reviews yet'}
            </span>
            <span className='flex items-center gap-1.5 capitalize'>
              {isNight ? <Moon size={17} aria-hidden='true' /> : <Sun size={17} aria-hidden='true' />}
              {worker.shift} shift{isNight && ' (+20%)'}
            </span>
            {worker.age && <span>Age {worker.age}</span>}
          </div>
        </div>
        {action}
      </div>

      <div className='grid gap-8 p-6 md:grid-cols-2'>
        <div>
          <h3 className='mb-3 text-lg font-bold'>Skills</h3>
          {services.length > 0 ? (
            <ul className='space-y-4'>
              {services.map((service, index) => {
                const rating = Number(expertise[index]) || 0;
                return (
                  <li key={service.id}>
                    <div className='mb-1.5 flex justify-between text-sm font-medium'>
                      <span>{getServiceMeta(service.name).label}</span>
                      <span>{rating}/5</span>
                    </div>
                    <div className='h-2 rounded-full bg-slate-100'>
                      <div className='h-2 rounded-full bg-blue-700' style={{ width: `${rating * 20}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className='text-slate-600'>No services listed</p>
          )}
        </div>
        <div>
          <h3 className='mb-3 text-lg font-bold'>Contact</h3>
          {isAuthenticated ? (
            <div className='space-y-2 text-slate-700'>
              <p className='flex items-center gap-2 break-all'>
                <Mail size={17} className='shrink-0' aria-hidden='true' /> Email: {worker.email || 'N/A'}
              </p>
              <p className='flex items-center gap-2'>
                <Phone size={17} className='shrink-0' aria-hidden='true' /> Phone: {worker.phone || 'N/A'}
              </p>
            </div>
          ) : (
            <p className='text-slate-600'>
              <Link to='/login' state={{ from: location.pathname }} className='font-semibold text-blue-700 hover:underline'>
                Log in
              </Link>{' '}
              to see contact details
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default WorkerDetailsCard;
