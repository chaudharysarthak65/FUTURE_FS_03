import React from 'react';

const MenuItem = ({ name, price, description }) => {
  return (
    <div className="group flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 border-b border-brand-brown/10 hover:bg-brand-orange/5 transition-colors px-2 rounded-sm origin-left">
      <div className="flex-1 pr-4">
        <h4 className="text-xl font-bold font-serif text-brand-brown group-hover:text-brand-orange transition-colors">
          {name}
        </h4>
        {description && (
          <p className="text-sm text-brand-brown/70 mt-1 italic font-light">
            {description}
          </p>
        )}
      </div>
      <div className="mt-2 sm:mt-0 font-bold text-brand-red text-lg whitespace-nowrap">
        {price}
      </div>
    </div>
  );
};

export default MenuItem;
