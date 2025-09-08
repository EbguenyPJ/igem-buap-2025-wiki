// src/contents/home.tsx

import { TochtliDialogue } from "@/components/visuals/TochtliDialogue";
import { WaveDivider } from "@/components/visuals/WaveDivider";
import { homeDialogues } from "@/consts/dialogues/home-dialogs";
import SurFactory from '@/assets/images/SurFactory.svg';
import homeVideo from '@/assets/videos/IGEM_BUAP_HOME.mp4';

export function Home() {
  return (
    <>
      <section className="home-banner">
        
        {/* Para renderizar un video desde alguna web */}
        {/* <iframe
          className="home-banner-video"
          src="https://www.youtube.com/embed/KJY-Im7Oqjs?autoplay=1&mute=1&loop=1&playlist=KJY-Im7Oqjs&controls=0&showinfo=0"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe> */}

        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="home-banner-video"
        >
          <source src={homeVideo} type="video/mp4" />
          Tu navegador no soporta el tag de video.
        </video>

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

      <section className="flex h-full flex-col items-center p-8">
        <div className="bg-white/90 rounded-lg p-6 m-4 shadow-lg -mt-24 relative z-10">
          <p className="text-lg text-gray-700 mb-4">
            Testing if the page renders correctly. If you can see this, the React app is working!
          </p>
        </div>
        {homeDialogues.map(dialog => (
          <TochtliDialogue key={dialog.id} {...dialog} />
        ))}
      </section>
    </>
  );
}