import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";

type PerformanceModalProps = {
  activeModal: "gamification" | "competitions" | null;
  onClose: () => void;
  gamificationImages: string[];
  currentGamificationIndex: number;
  onGamificationIndexChange: (index: number) => void;
  compImages: string[];
  currentCompIndex: number;
  onCompIndexChange: (index: number) => void;
};

function ModalCarousel({
  images,
  currentIndex,
  onIndexChange,
  altPrefix,
}: {
  images: string[];
  currentIndex: number;
  onIndexChange: (index: number) => void;
  altPrefix: string;
}) {
  return (
    <div className="relative flex-1 min-h-0 w-full flex items-center justify-center px-12 md:px-16 py-2">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onIndexChange((currentIndex - 1 + images.length) % images.length);
        }}
        className="absolute left-2 md:left-4 z-10 p-3 bg-black/50 rounded-full text-sand hover:bg-black/80 transition-colors"
        aria-label="Previous image"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
      </button>

      <div className="flex h-full w-full max-w-4xl items-center justify-center rounded-lg border border-white/10 bg-black/20 p-4">
        <img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`${altPrefix} ${currentIndex + 1}`}
          className="max-h-full max-w-full w-auto h-auto object-contain"
        />
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onIndexChange((currentIndex + 1) % images.length);
        }}
        className="absolute right-2 md:right-4 z-10 p-3 bg-black/50 rounded-full text-sand hover:bg-black/80 transition-colors"
        aria-label="Next image"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
      </button>
    </div>
  );
}

function DotIndicators({
  count,
  currentIndex,
  onSelect,
}: {
  count: number;
  currentIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="flex shrink-0 justify-center gap-3 pb-6 pt-2">
      {Array.from({ length: count }, (_, idx) => (
        <button
          key={idx}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(idx);
          }}
          className={`w-2.5 h-2.5 rounded-full transition-colors ${idx === currentIndex ? "bg-sand" : "bg-sand/20"}`}
          aria-label={`Go to image ${idx + 1}`}
        />
      ))}
    </div>
  );
}

export function PerformanceModal({
  activeModal,
  onClose,
  gamificationImages,
  currentGamificationIndex,
  onGamificationIndexChange,
  compImages,
  currentCompIndex,
  onCompIndexChange,
}: PerformanceModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted || !activeModal) return null;

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
        animate={{ opacity: 1, backdropFilter: "blur(24px)" }}
        exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 pointer-events-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-[min(96vw,1200px)] h-[min(92vh,900px)] flex flex-col bg-[#141109] rounded-xl overflow-hidden shadow-2xl border border-white/10 pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {activeModal === "gamification" && (
            <div className="flex flex-col h-full min-h-0">
              <div className="shrink-0 px-6 pt-6 pb-3 text-center">
                <h3 className="font-pragmatica text-2xl md:text-4xl text-sand uppercase tracking-tight">
                  Recognition & Gamification
                </h3>
                <p className="text-sand/60 text-sm md:text-base font-sans leading-relaxed mt-2 max-w-2xl mx-auto">
                  You turn daily activities into measurable achievements. By gamifying the workflow, you build momentum and reward consistent effort.
                </p>
              </div>
              <ModalCarousel
                images={gamificationImages}
                currentIndex={currentGamificationIndex}
                onIndexChange={onGamificationIndexChange}
                altPrefix="Gamification"
              />
              <DotIndicators
                count={gamificationImages.length}
                currentIndex={currentGamificationIndex}
                onSelect={onGamificationIndexChange}
              />
            </div>
          )}

          {activeModal === "competitions" && (
            <div className="flex flex-col h-full min-h-0">
              <div className="shrink-0 px-6 pt-6 pb-3 text-center">
                <h3 className="font-pragmatica text-2xl md:text-4xl text-sand uppercase tracking-tight">
                  Competitions & Incentives
                </h3>
              </div>
              <ModalCarousel
                images={compImages}
                currentIndex={currentCompIndex}
                onIndexChange={onCompIndexChange}
                altPrefix="Competition"
              />
              <DotIndicators count={compImages.length} currentIndex={currentCompIndex} onSelect={onCompIndexChange} />
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 md:top-5 md:right-5 w-11 h-11 bg-black/50 hover:bg-black/80 text-sand rounded-full flex items-center justify-center border border-sand/20 transition-colors z-[210] font-pragmatica text-xl pointer-events-auto"
            aria-label="Close modal"
          >
            ✕
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}
