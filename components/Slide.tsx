import React from 'react';
import type { SlideData } from '../types';

interface SlideProps {
  slide: SlideData;
}

const SlideContent: React.FC<Pick<SlideData, 'title' | 'subtitle' | 'content'>> = ({ title, subtitle, content }) => (
  <div className="flex flex-col justify-center text-left h-full p-8">
    {title && <h1 className="text-4xl md:text-6xl font-bold text-amber-400 mb-4">{title}</h1>}
    {subtitle && <h2 className="text-2xl md:text-3xl font-light text-slate-200 mb-6">{subtitle}</h2>}
    {content}
  </div>
);


const Slide: React.FC<SlideProps> = ({ slide }) => {
  const { layout, title, subtitle, content, image, bgColor } = slide;

  const renderLayout = () => {
    switch (layout) {
      case 'title':
        return (
          <div className="flex items-center justify-center text-center h-full">
            <div>
              <h1 className="text-6xl md:text-8xl font-bold text-amber-400 mb-4">{title}</h1>
              {subtitle && <h2 className="text-3xl md:text-4xl font-light text-slate-200">{subtitle}</h2>}
            </div>
          </div>
        );
      
      case 'full-bg':
        return (
            <div className="relative w-full h-full flex flex-col items-center justify-center text-center rounded-lg overflow-hidden">
                {image && <img src={image.src} alt={image.alt} className="absolute inset-0 w-full h-full object-cover z-0" />}
                <div className="absolute inset-0 bg-black bg-opacity-70 z-10"></div>
                <div className="relative z-20 p-4 md:p-8 w-full max-w-4xl flex flex-col h-full justify-center">
                    <div className="flex-shrink-0">
                      {title && <h1 className="text-5xl md:text-7xl font-bold text-white mb-2 drop-shadow-lg">{title}</h1>}
                      {subtitle && <h2 className="text-2xl md:text-3xl font-light text-slate-200 mb-6 drop-shadow-lg">{subtitle}</h2>}
                    </div>
                    <div className="flex-grow min-h-0">
                      {content}
                    </div>
                </div>
            </div>
        );

      case 'split-left':
        return (
          <div className="grid md:grid-cols-2 gap-8 h-full items-center">
            <div className="w-full h-full flex items-center justify-center">
              {image && <img src={image.src} alt={image.alt} className="max-h-[80vh] w-auto object-contain rounded-lg shadow-2xl" />}
            </div>
            <SlideContent title={title} subtitle={subtitle} content={content} />
          </div>
        );

      case 'split-right':
        return (
          <div className="grid md:grid-cols-2 gap-8 h-full items-center">
            <SlideContent title={title} subtitle={subtitle} content={content} />
            <div className="w-full h-full flex items-center justify-center">
              {image && <img src={image.src} alt={image.alt} className="max-h-[80vh] w-auto object-contain rounded-lg shadow-2xl" />}
            </div>
          </div>
        );
      
      case 'four-quadrant':
        return (
          <div className="flex flex-col h-full justify-center">
            {title && <h1 className="text-center text-4xl md:text-6xl font-bold text-amber-400 mb-8">{title}</h1>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow">
              {content}
            </div>
          </div>
        );

      default:
        return <div>Layout not defined</div>;
    }
  };

  return (
    <div className={`w-full h-full ${bgColor || 'bg-slate-900'}`}>
      {renderLayout()}
    </div>
  );
};

export default Slide;
