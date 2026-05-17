import { ReactNode } from "react";
import "../styles/fonts.css";
import { motion, AnimatePresence } from "motion/react";
import { slides } from "./Slides";
import { useState, useEffect, useCallback } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "Space" || e.key === " ") {
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        prevSlide();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  const CurrentSlideComponent = slides[currentSlide].component;
  const currentImage = slides[currentSlide].image;

  return (
    <div className="relative w-screen h-screen bg-washed-black overflow-hidden selection:bg-sand selection:text-washed-black">
      {/* Background Image with Cinematic Transitions */}
      <AnimatePresence mode="popLayout">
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
      </AnimatePresence>

      {/* Film Grain Texture */}
      {!(slides[currentSlide] as any).hideGrain && (
        <div className="film-grain mix-blend-overlay" />
      )}

      {/* Slide Content Content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between p-8 md:p-16 lg:p-24 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={(slides[currentSlide] as any).groupKey || currentSlide}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="flex-1 w-full h-full pointer-events-auto"
          >
            <CurrentSlideComponent />
          </motion.div>
        </AnimatePresence>

        {/* Navigation & Progress */}
        <div className="flex items-center justify-between mt-auto pt-12 text-sand/60 pointer-events-auto">
          <div className="text-xs tracking-[0.2em] font-sans uppercase">
            Transformation / {String(currentSlide + 1).padStart(2, '0')}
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
    </div>
  );
}
