import React, { useState, useCallback, useEffect } from 'react';
import { SLIDES } from './constants';
import Slide from './components/Slide';
import ProgressBar from './components/ProgressBar';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const goToNextSlide = useCallback(() => {
    setCurrentSlideIndex((prevIndex) => Math.min(prevIndex + 1, SLIDES.length - 1));
  }, []);

  const goToPrevSlide = useCallback(() => {
    setCurrentSlideIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        goToNextSlide();
      } else if (event.key === 'ArrowLeft') {
        goToPrevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goToNextSlide, goToPrevSlide]);

  const currentSlide = SLIDES[currentSlideIndex];

  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-slate-900 text-white font-sans">
      <div className="w-full h-full max-w-7xl mx-auto p-4 md:p-8">
         <Slide key={currentSlide.id} slide={currentSlide} />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-black bg-opacity-30 backdrop-blur-sm print:hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="text-sm text-slate-400">Al-Muwaddah | Investor Deck</span>
           <ProgressBar current={currentSlideIndex + 1} total={SLIDES.length} />
          <Navigation
            onPrev={goToPrevSlide}
            onNext={goToNextSlide}
            isFirst={currentSlideIndex === 0}
            isLast={currentSlideIndex === SLIDES.length - 1}
          />
        </div>
      </div>
    </div>
  );
};

export default App;