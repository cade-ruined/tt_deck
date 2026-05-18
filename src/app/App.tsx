import { ReactNode } from "react";
import "../styles/fonts.css";
import { motion, AnimatePresence } from "motion/react";
import { slides } from "./Slides";
import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { SlideNavigationContext } from "./SlideNavigationContext";
import { ChevronRight, ChevronLeft, Grid, X } from "lucide-react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";

function ThumbnailSlide({ SlideComponent, bgImage, hideGrain }: { SlideComponent: any, bgImage: string, hideGrain?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setScale(entry.contentRect.width / 1920);
      }
    });
    observer.observe(containerRef.current);
    setScale(containerRef.current.getBoundingClientRect().width / 1920);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden bg-washed-black rounded-[inherit]">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <ImageWithFallback
          src={bgImage}
          alt="Cinematic background"
          className="w-full h-full object-cover filter contrast-125 saturate-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-washed-black via-washed-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-washed-black via-transparent to-washed-black/80" />
      </div>
      <div 
        className="absolute top-0 left-0 origin-top-left z-10 w-[1920px] h-[1080px] p-24 pointer-events-none"
        style={{ transform: `scale(${scale})` }}
      >
        <SlideComponent />
      </div>
    </div>
  );
}

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  const slideNavigation = useMemo(
    () => ({ nextSlide, prevSlide }),
    [nextSlide, prevSlide]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isMenuOpen) {
        if (e.key === "Escape") setIsMenuOpen(false);
        return;
      }
      
      if (e.key === "ArrowRight" || e.key === "Space" || e.key === " ") {
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        prevSlide();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide, isMenuOpen]);

  const CurrentSlideComponent = slides[currentSlide].component;
  const currentImage = slides[currentSlide].image;

  return (
    <SlideNavigationContext.Provider value={slideNavigation}>
    <motion.div className="relative w-screen h-screen bg-washed-black overflow-hidden selection:bg-sand selection:text-washed-black">
      {/* Background Image with Cinematic Transitions */}
      <AnimatePresence mode="popLayout">
        {currentImage !== "none" && (
          <motion.div
            key={currentImage}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.4, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-0"
          >
            <ImageWithFallback
              src={currentImage}
              alt="Cinematic background"
              className="w-full h-full object-cover filter contrast-125 saturate-50"
            />
            {/* Vignette & Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-washed-black via-washed-black/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-washed-black via-transparent to-washed-black/80" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Film Grain Texture */}
      {!isMenuOpen && !(slides[currentSlide] as any).hideGrain && (
        <div className="film-grain mix-blend-overlay pointer-events-none" />
      )}

      {/* Slide Content Content */}
      <div className={`relative z-10 w-full h-full flex flex-col justify-between pointer-events-none ${(slides[currentSlide] as any).fullScreen ? '' : 'p-8 md:p-16 lg:p-24'}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={(slides[currentSlide] as any).groupKey || currentSlide}
            initial={(slides[currentSlide] as any).fullScreen ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={(slides[currentSlide] as any).fullScreen ? { opacity: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative flex-1 w-full min-h-0 overflow-hidden pointer-events-auto"
          >
            <CurrentSlideComponent />
          </motion.div>
        </AnimatePresence>

        {/* Navigation & Progress */}
        <div className="relative z-[100] flex items-center justify-between mt-auto pt-12 text-sand/60 pointer-events-auto">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="flex items-center gap-2 text-xs tracking-[0.2em] font-sans uppercase hover:text-sand transition-colors group"
            >
              <Grid size={16} className="opacity-60 group-hover:opacity-100 transition-opacity" />
              <span>Grid View</span>
            </button>
            <div className="text-xs tracking-[0.2em] font-sans uppercase opacity-50 hidden sm:block">
              Slide / {String(currentSlide + 1).padStart(2, '0')}
            </div>
          </div>
          
          <div className="flex gap-8 items-center">
            <button
              onClick={prevSlide}
              className="hover:text-sand transition-colors p-2"
              aria-label="Previous Slide"
            >
              <ChevronLeft size={20} strokeWidth={1} />
            </button>
            
            <div className="flex gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-[1px] transition-all duration-500 ${
                    idx === currentSlide ? "w-8 bg-sand" : "w-4 bg-sand/30 hover:bg-sand/60"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="hover:text-sand transition-colors p-2"
              aria-label="Next Slide"
            >
              <ChevronRight size={20} strokeWidth={1} />
            </button>
          </div>
        </div>
      </div>

      {/* Grid View Modal */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(24px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 z-50 bg-black/80 overflow-y-auto pointer-events-auto p-8 md:p-16 lg:p-24"
          >
            <div className="max-w-[1600px] mx-auto h-full flex flex-col">
              <div className="flex justify-between items-center mb-12">
                <h2 className="font-pragmatica text-2xl uppercase tracking-widest text-sand">All Slides</h2>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-2 text-xs tracking-[0.2em] font-sans uppercase text-sand/60 hover:text-sand transition-colors group"
                >
                  <span>Close</span>
                  <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-8 pb-16">
                {slides.map((slide, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.03, duration: 0.4 }}
                    onClick={() => {
                      setCurrentSlide(idx);
                      setIsMenuOpen(false);
                    }}
                    className={`cursor-pointer group flex flex-col gap-3 ${
                      idx === currentSlide ? "opacity-100" : "opacity-50 hover:opacity-100"
                    } transition-all duration-300 hover:-translate-y-1`}
                  >
                    <div
                      className={`aspect-video w-full rounded-md overflow-hidden border ${
                        idx === currentSlide ? "border-sand shadow-[0_0_15px_rgba(248,240,226,0.3)]" : "border-white/10 group-hover:border-white/30"
                      } relative bg-black`}
                    >
                      <ThumbnailSlide 
                        SlideComponent={slide.component} 
                        bgImage={slide.image} 
                        hideGrain={(slide as any).hideGrain} 
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors pointer-events-none" />
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-sans text-[0.65rem] tracking-widest text-sand uppercase">
                        Slide {String(idx + 1).padStart(2, "0")}
                      </span>
                      {idx === currentSlide && (
                        <div className="w-1.5 h-1.5 rounded-full bg-sand" />
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
    </SlideNavigationContext.Provider>
  );
}
