"use client";
import { useState, useEffect, forwardRef, Ref, useRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { storyData } from '@/consts/tochtli-story-data';
import { motion } from 'framer-motion';



const Page = forwardRef<HTMLDivElement, { children: React.ReactNode, className?: string }>(({ children, className }, ref) => {
  return (
    <div className={`page ${className}`} ref={ref}>
      {children}
    </div>
  );
});
Page.displayName = 'Page';

const AnyFlipBook = HTMLFlipBook as any;

const kenBurnsVariants = [
  { initial: { scale: 1.2, x: '2%', y: '-2%' }, animate: { scale: 1, x: 0, y: 0 } },
  { initial: { scale: 1, x: 0, y: 0 }, animate: { scale: 1.15, x: '-4%', y: '-2%' } },
];

export default function TochtliStoryBook() {
  const [currentPage, setCurrentPage] = useState(0);
  const [dimensions, setDimensions] = useState({ width: 550, height: 733 });

  useEffect(() => {
    const updateDimensions = () => {
      const isMobile = window.innerWidth < 768;
      const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
      
      if (isMobile) {
        // Mobile: más pequeño y ajustado
        setDimensions({
          width: Math.min(window.innerWidth * 0.85, 350),
          height: Math.min(window.innerHeight * 0.7, 466)
        });
      } else if (isTablet) {
        // Tablet: tamaño medio
        setDimensions({
          width: Math.min(window.innerWidth * 0.7, 450),
          height: Math.min(window.innerHeight * 0.75, 600)
        });
      } else {
        // Desktop: tamaño completo
        setDimensions({ width: 550, height: 733 });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const handlePageFlip = (e: any) => {
    setCurrentPage(e.data);
  };

  return (
    <div className="storybook-container">
      <AnyFlipBook
        width={dimensions.width} 
        height={dimensions.height}
        minWidth={280} 
        maxWidth={1000} 
        minHeight={370} 
        maxHeight={1533}
        maxShadowOpacity={0.5} 
        showCover={true} 
        mobileScrollSupport={true}
        onFlip={handlePageFlip} 
        className="storybook-album"
      >
        <Page className="cover">
          <div className="page-content">
            <img src="https://static.igem.wiki/teams/5575/wikisresource/comic/panel3.webp" alt="Tochtli Comic Cover" className="cover-image" />
            <div className="cover-text">
              <h1>Tochtli: The Guardian of Breath</h1>
              <p>Click to open</p>
            </div>
          </div>
        </Page>

        {storyData.map((panel, index) => (
          [
            <Page key={`img-${panel.id}`} className="image-page">
              <div className="page-image-container">
                <motion.img
                  src={panel.image}
                  alt={`Panel ${panel.id}`}
                  className="page-image"
                  variants={kenBurnsVariants[index % kenBurnsVariants.length]}
                  initial="initial"
                  animate="animate"
                  transition={{
                    duration: 12,
                    ease: "linear",
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                />
              </div>
            </Page>,
            <Page key={`text-${panel.id}`} className="text-page">
              <div className="page-content">
                <div className="text-content">
                  <p className="text-narrator-en">{panel.text_en}</p>
                  {panel.dialogue_en && <p className="text-dialogue-en">"{panel.dialogue_en}"</p>}
                  <hr className="separator" />
                  <p className="text-narrator-es">{panel.text_es}</p>
                  {panel.dialogue_es && <p className="text-dialogue-es">"{panel.dialogue_es}"</p>}
                </div>
              </div>
            </Page>
          ]
        ))}

        <Page className="cover">
          <div className="page-content">
           
              <img src={"https://static.igem.wiki/teams/5575/wikisresource/home/logoprincipal.webp"} alt="iGEM BUAP Logo" className="cover-image w-auto h-auto bg-white p-4" />
         
            <div className="cover-text">
              <h2>The End</h2>
            </div>
          </div>
        </Page>
      </AnyFlipBook>
    </div>
  );
}