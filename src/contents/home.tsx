import { TochtliDialogue } from "@/components/visuals/TochtliDialogue";
import { WaveDivider } from "@/components/visuals/WaveDivider";
import { homeDialogues } from "@/consts/dialogues/home-dialogs";
import SurFactory from '@/assets/images/SurFactory.svg';

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { ScrollTrigger } from "@/components/visuals/ScrollTrigger"; 

export function Home() {
  const [activeIndex, setActiveIndex] = useState(-1);
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const [isSoundEnabled, setIsSoundEnabled] = useState(false);

  useEffect(() => {
    const unlockAudio = () => {
      setAudioUnlocked(true);
      document.removeEventListener("click", unlockAudio);
    };
    
    document.addEventListener("click", unlockAudio);

    return () => {
      document.removeEventListener("click", unlockAudio);
    };
  }, []);

  return (
    <>
      <section className="home-banner">
        <iframe
          className="home-banner-video"
          src="https://www.youtube.com/embed/_9AxbtTxhWo?autoplay=1&mute=1&loop=1&playlist=_9AxbtTxhWo&controls=0&showinfo=0"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>

        <div className="absolute top-0 left-0 h-full w-full bg-primary/70" />

        <div className="animation-container relative z-10">
          <img 
            src={SurFactory} 
            alt="Surfactory Logo" 
            className="animate-text-lifework h-64 md:h-80"
          />
          <h1 
            className="animate-text-lifework text-4xl md:text-5xl font-bold text-white text-center"
            style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.5)', animationDelay: '0.5s' }}
          >
            Welcome to BUAP-Puebla iGEM 2025!
          </h1>
        </div>
        
        <WaveDivider />
      </section>

      <section className="relative w-full">
        <button
          onClick={() => setIsSoundEnabled(!isSoundEnabled)}
          className="fixed bottom-5 right-5 z-50 rounded-full bg-black/50 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-black/70"
        >
          {isSoundEnabled ? "Disable Sound" : "Enable Sound"}
        </button>

        <div className="sticky top-0 flex h-screen items-center justify-center">

          <AnimatePresence mode="wait">
            {activeIndex !== -1 && (
              <TochtliDialogue
                key={activeIndex}
                {...homeDialogues[activeIndex]}
                audioUnlocked={audioUnlocked}
                isSoundEnabled={isSoundEnabled}
              />
            )}
          </AnimatePresence>
        </div>

        <div className="relative -mt-[100vh] pointer-events-none">
          {homeDialogues.map((_, index) => (
            <ScrollTrigger
              key={index}
              index={index}
              setActiveIndex={setActiveIndex}
            />
          ))}
        </div>
      </section>
    </>
  );
}