import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { PPT_SLIDES } from '../constants';
import MarketChart from '../components/charts/MarketChart';
import ContentRadar from '../components/charts/ContentRadar';
import ChurnChart from '../components/charts/ChurnChart';

const PPTView: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slide = PPT_SLIDES[currentSlide];

  const nextSlide = () => {
    if (currentSlide < PPT_SLIDES.length - 1) setCurrentSlide(curr => curr + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(curr => curr - 1);
  };

  const renderChart = (id?: string) => {
    switch (id) {
      case 'market': return <MarketChart />;
      case 'content': return <ContentRadar />;
      case 'churn': return <ChurnChart />;
      default: return null;
    }
  };

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-5xl aspect-video bg-white text-black shadow-2xl rounded-lg overflow-hidden relative flex flex-col">
        {/* Slide Header */}
        <div className="bg-black text-white p-8 flex justify-between items-center border-b-4 border-red-600">
          <div>
            <h1 className="text-3xl font-bold">{slide.title}</h1>
            {slide.subtitle && <h2 className="text-xl text-gray-400 mt-2">{slide.subtitle}</h2>}
          </div>
          <div className="text-red-600 font-bold text-2xl">NETFLIX</div>
        </div>

        {/* Slide Content */}
        <div className="flex-1 p-12 bg-[#f5f5f5] flex">
          <div className={`${slide.type === 'chart' ? 'w-1/3' : 'w-full'} pr-8 flex flex-col justify-center`}>
            <ul className="space-y-6">
              {slide.bullets.map((bullet, idx) => (
                <li key={idx} className="text-2xl font-medium text-gray-800 flex items-start">
                  <span className="text-red-600 mr-4">•</span>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
          
          {slide.type === 'chart' && (
            <div className="w-2/3 flex items-center justify-center bg-white p-4 rounded shadow-inner border border-gray-200">
               {/* Wrapper to override dark mode styles for PPT view */}
               <div className="w-full filter invert contrast-125">
                 {renderChart(slide.chartId)}
               </div>
            </div>
          )}
        </div>

        {/* Slide Footer */}
        <div className="p-4 bg-gray-200 text-gray-500 text-sm flex justify-between">
          <span>Google AI Studio 분석 보고서</span>
          <span>{currentSlide + 1} / {PPT_SLIDES.length}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center space-x-6">
        <button 
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="p-3 bg-[#1f1f1f] rounded-full hover:bg-red-600 disabled:opacity-30 disabled:hover:bg-[#1f1f1f] transition-colors"
        >
          <ChevronLeft className="text-white" />
        </button>
        <span className="text-gray-400 font-mono">SLIDE {currentSlide + 1} OF {PPT_SLIDES.length}</span>
        <button 
          onClick={nextSlide}
          disabled={currentSlide === PPT_SLIDES.length - 1}
          className="p-3 bg-[#1f1f1f] rounded-full hover:bg-red-600 disabled:opacity-30 disabled:hover:bg-[#1f1f1f] transition-colors"
        >
          <ChevronRight className="text-white" />
        </button>
      </div>
    </div>
  );
};

export default PPTView;