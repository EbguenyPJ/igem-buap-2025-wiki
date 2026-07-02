"use client";
import { useState, useEffect, forwardRef, useRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { storyData } from '@/consts/tochtli-story-data';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react';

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

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function TochtliStoryBook() {
  const [currentPage, setCurrentPage] = useState(0);
  const [dimensions, setDimensions] = useState({ width: 550, height: 733 });
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const bookRef = useRef<any>(null);
  const activeAudio = useRef<{ narrator?: HTMLAudioElement; dialogue?: HTMLAudioElement }>({});
  const advanceTimer = useRef<ReturnType<typeof setTimeout>>();
  const isPlayingRef = useRef(isPlaying);
  const isMutedRef = useRef(isMuted);
  const prevPage = useRef(0);

  const totalPages = 1 + storyData.length * 2 + 1; // portada + (imagen+texto)*N + contraportada
  const flippingTime = prefersReducedMotion ? 0 : 1200; // giro lento y con "peso"

  // Mantener refs sincronizadas para leerlas dentro de callbacks de audio.
  useEffect(() => { isPlayingRef.current = isPlaying; }, [isPlaying]);
  useEffect(() => { isMutedRef.current = isMuted; }, [isMuted]);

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

  const getFlip = () => bookRef.current?.pageFlip?.();
  const goNext = () => getFlip()?.flipNext();
  const goPrev = () => getFlip()?.flipPrev();

  // Programa el avance automático a la siguiente página (solo si el autoplay está activo).
  const queueAdvance = (delay: number) => {
    clearTimeout(advanceTimer.current);
    if (!isPlayingRef.current) return;
    advanceTimer.current = setTimeout(() => {
      const flip = getFlip();
      if (!flip) return;
      if (flip.getCurrentPageIndex() >= totalPages - 1) {
        setIsPlaying(false); // fin del cuento
        return;
      }
      flip.flipNext();
    }, delay);
  };

  // Reproducción de audio por escena + ritmo del autoplay.
  useEffect(() => {
    const stopAllAudio = () => {
      activeAudio.current.narrator?.pause();
      activeAudio.current.dialogue?.pause();
      activeAudio.current = {};
    };

    // Distinguir un "pause" (autoplay apagado sin cambiar de página) de un cambio de página real.
    const isPauseToggle = !isPlaying && currentPage === prevPage.current;
    prevPage.current = currentPage;

    stopAllAudio();
    clearTimeout(advanceTimer.current);

    if (isPauseToggle) return; // solo detener; no reiniciar la narración

    // Cada panel ocupa 2 páginas (imagen + texto); la página 0 es la portada.
    const pageIndex = Math.floor((currentPage - 1) / 2);
    const isStoryPage = pageIndex >= 0 && pageIndex < storyData.length;

    if (!isStoryPage) {
      // Portada / contraportada: mantener un instante en autoplay antes de avanzar.
      queueAdvance(2500);
      return () => clearTimeout(advanceTimer.current);
    }

    const activePanel = storyData[pageIndex];
    const onComplete = () => queueAdvance(900);

    const playDialogue = () => {
      if (activePanel.audio_dialogo) {
        const dialogueAudio = new Audio(activePanel.audio_dialogo);
        dialogueAudio.muted = isMutedRef.current;
        activeAudio.current.dialogue = dialogueAudio;
        dialogueAudio.onended = onComplete;
        dialogueAudio.play().catch(e => { console.error("Error playing dialogue audio:", e); onComplete(); });
      } else {
        onComplete();
      }
    };

    const playNarration = () => {
      if (activePanel.audio_narrador) {
        const narratorAudio = new Audio(activePanel.audio_narrador);
        narratorAudio.muted = isMutedRef.current;
        activeAudio.current.narrator = narratorAudio;
        narratorAudio.onended = playDialogue;
        narratorAudio.play().catch(e => { console.error("Error playing narrator audio:", e); playDialogue(); });
      } else {
        playDialogue();
      }
    };

    playNarration();
    return () => { stopAllAudio(); clearTimeout(advanceTimer.current); };
  }, [currentPage, isPlaying]);

  // Silenciar/activar en vivo sin reiniciar la narración en curso.
  useEffect(() => {
    if (activeAudio.current.narrator) activeAudio.current.narrator.muted = isMuted;
    if (activeAudio.current.dialogue) activeAudio.current.dialogue.muted = isMuted;
  }, [isMuted]);

  const handlePageFlip = (e: any) => setCurrentPage(e.data);

  // Play/Pause del autoplay. Si estamos en la portada, entra al cuento.
  const togglePlay = () => {
    if (!isPlaying) {
      setIsPlaying(true);
      if (currentPage === 0) goNext();
    } else {
      setIsPlaying(false);
    }
  };

  const pageIndex = Math.floor((currentPage - 1) / 2);
  const progressLabel =
    currentPage === 0 ? 'Portada'
      : pageIndex >= storyData.length ? 'Fin'
        : `Escena ${pageIndex + 1} / ${storyData.length}`;

  return (
    <div className="storybook-container">
      <AnyFlipBook
        ref={bookRef}
        width={dimensions.width}
        height={dimensions.height}
        minWidth={280}
        maxWidth={1000}
        minHeight={370}
        maxHeight={1533}
        flippingTime={flippingTime}
        maxShadowOpacity={0.7}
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
              <button
                className="cover-play-button"
                onClick={(e) => { e.stopPropagation(); togglePlay(); }}
                aria-label="Reproducir el cuento con narración"
              >
                <Play size={22} fill="currentColor" />
                <span>Reproducir cuento</span>
              </button>
              <p>o pasa las páginas manualmente</p>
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
                  animate={prefersReducedMotion ? "initial" : "animate"}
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

      {currentPage > 0 && (
      <div className="storybook-controls" role="group" aria-label="Controles del cuento">
        <button onClick={goPrev} aria-label="Página anterior" className="sb-ctrl-btn">
          <ChevronLeft size={22} />
        </button>

        <button onClick={togglePlay} aria-label={isPlaying ? "Pausar" : "Reproducir"} className="sb-ctrl-btn sb-ctrl-play">
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
        </button>

        <button onClick={goNext} aria-label="Página siguiente" className="sb-ctrl-btn">
          <ChevronRight size={22} />
        </button>

        <span className="sb-ctrl-progress">{progressLabel}</span>

        <button
          onClick={() => setIsMuted(!isMuted)}
          aria-label={isMuted ? "Activar sonido" : "Silenciar"}
          className={`sb-ctrl-btn ${isPlaying && !isMuted ? 'sb-ctrl-audio-active' : ''}`}
        >
          {isMuted ? <VolumeX size={22} /> : <Volume2 size={22} />}
        </button>
      </div>
      )}
    </div>
  );
}
