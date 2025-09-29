import { TochtliDialogue } from "@/components/visuals/TochtliDialogue";
import { WaveDivider } from "@/components/visuals/WaveDivider";
import { homeDialogues } from "@/consts/dialogues/home-dialogs";
const SurFactory = 'https://static.igem.wiki/teams/5575/wikisresource/img-3804.webp';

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

      {/* Pulmonary Surfactant Information */}
      <section className="py-20 bg-gradient-to-br from-[#B8C8E8]/30 via-[#FFFAF5] to-[#292B60]/20">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-3xl p-8 mb-16 border border-[#B8C8E8]/30 shadow-lg">
            <h3 className="text-3xl font-bold text-[#292B60] mb-8">Understanding Pulmonary Surfactant</h3>
            
            <div className="space-y-6 text-[#292B60] leading-relaxed text-left">
              <p className="text-lg">
                Pulmonary surfactant is a complex liquid found in the lungs and is key in the respiration process. Its main function is to reduce surface tension in the alveoli, which are the tiny air balloons in the lungs where gas exchange is produced.
              </p>

              <p className="text-lg">
                Pulmonary surfactant is a mix of lipids and proteins produced in the lungs and secreted in the alveoli. Its structure consisting of:
              </p>

              <div className="ml-6 space-y-4">
                <div>
                  <p className="text-lg font-semibold">-Phospholipids</p>
                  <p className="text-lg ml-4">
                    These are the main components, they are responsible in reducing surface tension in the alveoli. Important examples include phosphatidylcholine (PC) and phosphatidylglycerol (PG).
                  </p>
                </div>

                <div>
                  <p className="text-lg font-semibold">-Proteins</p>
                  
                  <div className="ml-4 space-y-3">
                    <p className="text-lg">
                      <strong>SP-A (Surfactant Protein A):</strong> a hydrophilic protein that regulates the surfactant function. It binds to lipids and other surfactant components, which helps stabilize the surfactant structure and regulate its function. It also has immunomodulating properties and aids in the defense against pathogens.
                    </p>

                    <p className="text-lg">
                      <strong>SP-B (Surfactant Protein B):</strong> a hydrophobic protein essential for forming the lipid bilayer on the alveolar surface. It helps stabilize the surfactant structure and reduce surface tension in the alveoli.
                    </p>

                    <p className="text-lg">
                      <strong>SP-C (Surfactant Protein C):</strong> similar to SP-B, it helps stabilize the surfactant structure and reduce surface tension in the alveoli. It can also interact with lipids and other surfactant proteins to regulate their function.
                    </p>

                    <p className="text-lg">
                      <strong>SP-D (Surfactant protein D):</strong> a hydrophilic protein with immunomodulating properties that helps defend against pathogens, preventing respiratory infections.
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-lg">
                To produce a biosynthetic pulmonary surfactant, we need an expression system to create these key elements. Here's where our hero Pichia pastoris comes in. This super-powerful yeast produces high-quality proteins in large quantities. With this microorganism on our side, we can produce the proteins necessary to maintain healthy, functional lungs. It's time to leverage this expression system in the fight for lung health!
              </p>

              <div className="mt-8">
                <p className="text-2xl font-bold text-[#292B60]">
                  Let's save lungs!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}