import React from 'react';

interface NavigationProps {
  onPrev: () => void;
  onNext: () => void;
  isFirst: boolean;
  isLast: boolean;
}

const ArrowLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
);

const ArrowRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
);

const Navigation: React.FC<NavigationProps> = ({ onPrev, onNext, isFirst, isLast }) => {
  const baseClasses = "p-2 rounded-full text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-400";
  const enabledClasses = "bg-slate-700 hover:bg-amber-500";
  const disabledClasses = "bg-slate-800 text-slate-500 cursor-not-allowed";

  return (
    <div className="flex items-center space-x-4">
      <button
        onClick={onPrev}
        disabled={isFirst}
        className={`${baseClasses} ${isFirst ? disabledClasses : enabledClasses}`}
        aria-label="Previous Slide"
      >
        <ArrowLeftIcon/>
      </button>
      <button
        onClick={onNext}
        disabled={isLast}
        className={`${baseClasses} ${isLast ? disabledClasses : enabledClasses}`}
        aria-label="Next Slide"
      >
        <ArrowRightIcon/>
      </button>
    </div>
  );
};

export default Navigation;
