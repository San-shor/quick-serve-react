import React from 'react';

const SectionHeader = ({ icon: Icon, title }) => {
  return (
    <div className='mb-4 flex items-center gap-2.5'>
      <Icon className='h-6 w-6 text-blue-700' aria-hidden='true' />
      <h2 className='text-xl font-bold'>{title}</h2>
    </div>
  );
};

export default SectionHeader;
