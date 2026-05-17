import { ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import TechApp1 from "../imports/Container/Container";
import TechApp2 from "../imports/Container-1/Container";
import X1Mobile from "../imports/X1Mobile/X1Mobile";
import X2Mobile from "../imports/X2Mobile/X2Mobile";
import X3Mobile from "../imports/X3Mobile/X3Mobile";
import X4Mobile from "../imports/X4Mobile/X4Mobile";
import X5Mobile from "../imports/X5Mobile/X5Mobile";
import X6Mobile from "../imports/X6Mobile/X6Mobile";
import X7Mobile from "../imports/X7Mobile/X7Mobile";
import PP from "../imports/PP/PP";
import Overview from "../imports/Overview/Overview";
import Setter from "../imports/Setter/Setter";
import Closer from "../imports/Closer/Closer";
import TeamLead from "../imports/TeamLead/TeamLead";
import DistrictManager from "../imports/DistrictManager/DistrictManager";
import RegionalManager from "../imports/RegionalManager/RegionalManager";
import RegionalDirector from "../imports/RegionalDirector/RegionalDirector";
import Vp from "../imports/Vp/Vp";
import EndCover from "../imports/EndCover/EndCover";
import React, { useState, useMemo, useRef, useEffect } from "react";

// --- Layout Components for Slides ---

const SlideWrapper = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`w-full h-full flex flex-col justify-center ${className}`}>
    {children}
  </div>
);

const SectionTitle = ({ children }: { children: ReactNode }) => (
  <motion.h3 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3, duration: 0.8 }}
    className="text-[0.65rem] tracking-[0.3em] uppercase text-sand/50 font-sans mb-8"
  >
    {children}
  </motion.h3>
);

const Headline = ({ children, className = "" }: { children: ReactNode, className?: string }) => (
  <motion.h1 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    className={`font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tight text-balance text-sand font-light ${className}`}
  >
    {children}
  </motion.h1>
);

const BodyText = ({ children, className = "" }: { children: ReactNode, className?: string }) => (
  <motion.p 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.6, duration: 1 }}
    className={`font-sans text-lg md:text-xl leading-relaxed text-sand/70 font-light max-w-2xl mt-8 ${className}`}
  >
    {children}
  </motion.p>
);

const List = ({ items, className = "" }: { items: string[], className?: string }) => (
  <motion.ul 
    initial="hidden"
    animate="visible"
    variants={{
      visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.7 } },
      hidden: { opacity: 0 }
    }}
    className={`grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 mt-12 max-w-4xl font-sans ${className}`}
  >
    {items.map((item, i) => (
      <motion.li 
        key={i}
        variants={{
          hidden: { opacity: 0, x: -10 },
          visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
        }}
        className="flex items-start text-sand/80 text-sm tracking-wide border-t border-sand/10 pt-4 uppercase"
      >
        <span className="text-sand/30 mr-4 tabular-nums text-xs font-medium">0{i + 1}</span>
        {item}
      </motion.li>
    ))}
  </motion.ul>
);

const StatGroup = ({ stats }: { stats: { label: string; value: string }[] }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.7, duration: 1 }}
    className="flex gap-16 mt-16"
  >
    {stats.map((stat, i) => (
      <div key={i} className="flex flex-col">
        <span className="font-serif text-5xl md:text-6xl text-sand font-light tracking-tighter">{stat.value}</span>
        <span className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-sand/50 mt-2">{stat.label}</span>
      </div>
    ))}
  </motion.div>
)

// --- Slide Definitions ---

const Slide1 = () => (
  <SlideWrapper className="items-center text-center max-w-5xl mx-auto">
    <SectionTitle>Phase Zero</SectionTitle>
    <Headline className="max-w-4xl mx-auto flex flex-col gap-2">
      <span className="font-pragmatica tracking-[-0.06em] uppercase text-5xl md:text-7xl">We are not refreshing a brand.</span>
      <span className="font-serif italic text-4xl md:text-6xl text-sand/60">We are rebuilding an ecosystem.</span>
    </Headline>
    <BodyText className="text-center mx-auto mt-12 text-sand/50">
      The future belongs to systems that feel human. Legacy is no longer enough. Brands that survive evolve emotionally and operationally.
    </BodyText>
  </SlideWrapper>
);

const Slide2Base = ({ activeModal }: { activeModal?: string }) => {
  const isStatic = activeModal !== undefined;
  
  const modals = {
    "Technology": "To transcend legacy constraints, we implement a headless, microservices-led architecture. This ensures frictionless omni-channel experiences, rapid deployment of intelligent AI workflows, and resilient data structures that remain completely invisible to the end consumer, yet radically empower internal teams.",
    "Operations": "Growth introduces complexity; design eliminates it. We are auditing and rebuilding cross-functional systems to erase operational drag. By centralizing communication and aligning supply chain logistics with creative output, the organization moves with the agility of a startup and the precision of an enterprise.",
    "Performance": "Vanity metrics are dead. Our performance philosophy hinges on qualitative acquisition and structural retention. By leveraging sophisticated modeling, we optimize for lifetime value and brand equity, ensuring every dollar spent reinforces the brand's premium positioning rather than diluting it.",
    "Recruiting": "Talent is the ultimate competitive moat. We are reconstructing the employer brand to attract world-class disruptors. This means designing an internal culture that values radical accountability, creative autonomy, and execution—treating the team itself as the most vital product we build.",
    "Brand": "We are stripping away the noise. The brand transitions from reactive marketing to cultural gravity. Through muted palettes, disciplined typography, and cinematic storytelling, we create negative space—allowing the product and the community to become the focal point of the narrative."
  };

  return (
    <SlideWrapper>
      <motion.h3 
        initial={isStatic ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-[0.65rem] tracking-[0.3em] uppercase text-sand/50 font-sans mb-8"
      >
        The Friction
      </motion.h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center h-full">
        <div>
          <motion.h1 
            initial={isStatic ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className={`font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tight text-balance text-sand font-light text-4xl md:text-6xl flex flex-col gap-2`}
          >
            <span className="font-pragmatica tracking-[-0.06em] text-6xl md:text-8xl">TOP TIER</span>
            <span className="font-serif">Care of RU/NED</span>
          </motion.h1>
          <motion.p 
            initial={isStatic ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className={`font-sans text-lg md:text-xl leading-relaxed text-sand/70 font-light max-w-2xl mt-8`}
          >
            There is already something real here. But you've outgrown your brand.
          </motion.p>
        </div>
        <div>
          <motion.ul 
            initial={isStatic ? "visible" : "hidden"}
            animate="visible"
            variants={{
              visible: { opacity: 1, transition: { staggerChildren: isStatic ? 0 : 0.1, delayChildren: isStatic ? 0 : 0.7 } },
              hidden: { opacity: 0 }
            }}
            className={`grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 mt-12 max-w-4xl font-sans mt-0`}
          >
            {Object.keys(modals).map((item, i) => (
              <motion.li 
                key={i}
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  visible: { opacity: 1, x: 0, transition: { duration: isStatic ? 0 : 0.6 } }
                }}
                className={`flex items-start text-sm tracking-wide border-t border-sand/10 pt-4 uppercase transition-colors duration-500 ${activeModal === item ? 'text-sand font-medium' : 'text-sand/50'}`}
              >
                <span className="text-sand/30 mr-4 tabular-nums text-xs font-medium">0{i + 1}</span>
                {item}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>

      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="absolute inset-0 z-50 flex items-center justify-center p-6 md:p-12 -mx-8 md:-mx-16 lg:-mx-24 bg-washed-black/40"
          >
            <motion.div
              initial={{ y: 30, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 10, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="bg-washed-black border border-sand/10 max-w-3xl w-full p-10 md:p-16 relative shadow-2xl flex flex-col items-start text-left"
            >
              <h4 className="font-pragmatica tracking-[-0.04em] text-4xl md:text-6xl text-sand uppercase mb-2">{activeModal}</h4>
              <p className="font-serif italic text-sand/50 text-2xl md:text-3xl mb-8">Deep Dive</p>
              <div className="font-sans text-sand/70 leading-relaxed text-base md:text-lg">
                {modals[activeModal as keyof typeof modals]}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SlideWrapper>
  );
};

const Slide2 = () => <Slide2Base />;
const Slide2Tech = () => <Slide2Base activeModal="Technology" />;
const Slide2Brand = () => <Slide2Base activeModal="Brand" />;
const Slide2Ops = () => <Slide2Base activeModal="Operations" />;
const Slide2Perf = () => <Slide2Base activeModal="Performance" />;
const Slide2Recruiting = () => <Slide2Base activeModal="Recruiting" />;

const Slide3 = () => (
  <SlideWrapper>
    <SectionTitle>The Thesis</SectionTitle>
    <div className="max-w-4xl">
      <Headline className="flex flex-col gap-2">
        <span className="font-pragmatica tracking-[-0.06em] text-5xl md:text-7xl uppercase">A systems redesign.</span>
        <span className="font-serif italic text-4xl md:text-6xl text-sand/60">Not just a visual refresh.</span>
      </Headline>
      <BodyText className="max-w-3xl">
        The market has shifted towards culture-driven commerce. Customer expectations require intelligent automation masked by seamless, elevated design. <strong className="text-sand font-semibold">We have an opportunity to rewrite the category playbook.</strong>
      </BodyText>
      <StatGroup stats={[
        { label: "Market Evolution", value: "Shift" },
        { label: "Experience", value: "Fluid" },
        { label: "Infrastructure", value: "Modern" }
      ]} />
    </div>
  </SlideWrapper>
);

const Slide8Base = ({ activeModal }: { activeModal?: string }) => {
  const isStatic = activeModal !== undefined;
  
  const modals = {
    "Communication Breakdown": "Vision is not clearly communicated across the organization. Information flow from leadership to the field is problematic, and alignment across executives, HQ, and the field is weak.",
    "Customer Acquisition": "Heavy reliance on door-to-door methods with limited inbound generation or diversification. Marketing infrastructure appears underdeveloped, creating vulnerability to market shifts.",
    "Rep Retention": "Compensation, support, and sales enablement are cited as reasons for leaving. Rep perception is that leadership 'pushes hard'. There are systemic issues with rep satisfaction.",
    "Scaling Infrastructure": "Scaling is the top concern across responses. Infrastructure, processes, and support systems appear built for the current state, not future growth. Expansion plans exist, but infrastructure concerns persist.",
    "Tech Standardization": "While Salesforce is consistently used, automation is described as 'lacking' or 'unknown'. The tech stack exists but is underutilized, failing to create operational leverage."
  };

  return (
    <SlideWrapper>
      <motion.h3 
        initial={isStatic ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-[0.65rem] tracking-[0.3em] uppercase text-sand/50 font-sans mb-8"
      >
        The Problem
      </motion.h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center h-full">
        <div>
          <motion.h1 
            initial={isStatic ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className={`font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tight text-balance text-sand font-light flex flex-col gap-2`}
          >
            <span className="font-pragmatica tracking-[-0.06em] text-5xl md:text-7xl uppercase">Internal Audit</span>
            <span className="font-serif italic text-4xl md:text-6xl text-sand/60">Survey Insights.</span>
          </motion.h1>
          <motion.p 
            initial={isStatic ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className={`font-sans text-lg md:text-xl leading-relaxed text-sand/70 font-light max-w-2xl mt-8`}
          >
            Data reveals critical misalignments across communication, marketing, and scaling infrastructure that must be addressed before expansion.
          </motion.p>
        </div>
        <div>
          <motion.ul 
            initial={isStatic ? "visible" : "hidden"}
            animate="visible"
            variants={{
              visible: { opacity: 1, transition: { staggerChildren: isStatic ? 0 : 0.1, delayChildren: isStatic ? 0 : 0.7 } },
              hidden: { opacity: 0 }
            }}
            className={`grid grid-cols-1 gap-y-6 mt-12 max-w-4xl font-sans mt-0`}
          >
            {Object.keys(modals).map((item, i) => (
              <motion.li 
                key={i}
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  visible: { opacity: 1, x: 0, transition: { duration: isStatic ? 0 : 0.6 } }
                }}
                className={`flex items-start text-sm tracking-wide border-t border-sand/10 pt-4 uppercase transition-colors duration-500 ${activeModal === item ? 'text-sand font-medium' : 'text-sand/50'}`}
              >
                <span className="text-sand/30 mr-4 tabular-nums text-xs font-medium">0{i + 1}</span>
                {item}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>

      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="absolute inset-0 z-50 flex items-center justify-center p-6 md:p-12 -mx-8 md:-mx-16 lg:-mx-24 bg-washed-black/40"
          >
            <motion.div
              initial={{ y: 30, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 10, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="bg-washed-black border border-sand/10 max-w-3xl w-full p-10 md:p-16 relative shadow-2xl flex flex-col items-start text-left"
            >
              <h4 className="font-pragmatica tracking-[-0.04em] text-3xl md:text-5xl text-sand uppercase mb-2">{activeModal}</h4>
              <p className="font-serif italic text-sand/50 text-xl md:text-2xl mb-8">Survey Theme</p>
              <div className="font-sans text-sand/70 leading-relaxed text-base md:text-lg">
                {modals[activeModal as keyof typeof modals]}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SlideWrapper>
  );
};

const Slide8 = () => <Slide8Base />;
const Slide8Comm = () => <Slide8Base activeModal="Communication Breakdown" />;
const Slide8Acq = () => <Slide8Base activeModal="Customer Acquisition" />;
const Slide8Rep = () => <Slide8Base activeModal="Rep Retention" />;
const Slide8Scale = () => <Slide8Base activeModal="Scaling Infrastructure" />;
const Slide8Tech = () => <Slide8Base activeModal="Tech Standardization" />;

const SlideTechCover = () => (
  <SlideWrapper className="justify-center items-center text-center">
    <SectionTitle>Technology Strategy</SectionTitle>
    <Headline className="max-w-4xl mx-auto flex flex-col gap-2">
      <span className="font-pragmatica tracking-[-0.06em] text-5xl md:text-7xl uppercase">A Proprietary</span>
      <span className="font-serif italic text-4xl md:text-6xl text-sand/60">Digital Ecosystem.</span>
    </Headline>
    <BodyText className="text-center mx-auto mt-12 text-sand/50 max-w-3xl">
      Replacing disjointed third-party tools with a unified, high-performance platform designed specifically for our operations, culture, and scale.
    </BodyText>
  </SlideWrapper>
);

const SlideTechOverhaul = () => (
  <SlideWrapper>
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
      <div className="lg:col-span-5 z-10">
        <SectionTitle>Tech Overhaul</SectionTitle>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className={`font-serif text-5xl md:text-6xl leading-[1.1] tracking-tight text-balance text-sand font-light flex flex-col gap-2`}
        >
          <span className="font-pragmatica tracking-[-0.06em] text-4xl md:text-5xl uppercase">Your Custom OS &</span>
          <span className="font-serif italic text-3xl md:text-4xl text-sand/60">Backend Infrastructure.</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className={`font-sans text-lg leading-relaxed text-sand/70 font-light max-w-lg mt-8`}
        >
          Complete gamification and structural tracking. We are rolling out a bespoke mobile experience that transforms daily operations into an engaging, status-driven ecosystem for our teams.
        </motion.p>
        <List items={["Field Execution", "Training", "Recruiting", "Communication", "Culture", "Performance Visibility"]} className="mt-12 grid grid-cols-2 gap-x-4" />
      </div>
      <div className="lg:col-span-7 flex justify-center items-center relative h-full min-h-[500px]">
        <motion.div 
          initial={{ opacity: 0, y: 40, rotate: -5 }}
          animate={{ opacity: 1, y: 0, rotate: -5 }}
          transition={{ delay: 0.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute right-1/2 translate-x-1/4 z-10 origin-center scale-[0.4] md:scale-[0.45] xl:scale-[0.55]"
        >
          <TechApp1 />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 40, rotate: 5 }}
          animate={{ opacity: 1, y: 0, rotate: 5 }}
          transition={{ delay: 1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-1/2 -translate-x-1/4 z-20 origin-center scale-[0.4] md:scale-[0.45] xl:scale-[0.55] mt-16 md:mt-24 xl:mt-32"
        >
          <TechApp2 />
        </motion.div>
      </div>
    </div>
  </SlideWrapper>
);

const ScaledPage = ({ children }: { children: React.ReactNode }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setScale(entry.contentRect.width / 1080);
      }
    });
    observer.observe(containerRef.current);
    // Initial scale
    setScale(containerRef.current.getBoundingClientRect().width / 1080);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none rounded-[inherit]">
      <div 
        className="origin-top-left absolute top-0 left-0"
        style={{ width: 1080, height: 1920, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
};

const SlidePlaybookGrid = () => {
  const playbookPages = useMemo(() => [
    <X1Mobile key="1" />,
    <X2Mobile key="2" />,
    <X3Mobile key="3" />,
    <X4Mobile key="4" />,
    <X5Mobile key="5" />,
    <X6Mobile key="6" />,
    <X7Mobile key="7" />,
    <PP key="8" />,
    <Overview key="9" />,
    <Setter key="10" />,
    <Closer key="11" />,
    <TeamLead key="12" />,
    <DistrictManager key="13" />,
    <RegionalManager key="14" />,
    <RegionalDirector key="15" />,
    <Vp key="16" />,
    <EndCover key="17" />
  ], []);
  const [activeItem, setActiveItem] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeItem === null) return;
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Space') {
        e.stopPropagation();
        e.stopImmediatePropagation();
        setActiveItem(prev => prev !== null ? (prev === playbookPages.length - 1 ? 0 : prev + 1) : null);
      } else if (e.key === 'ArrowLeft') {
        e.stopPropagation();
        e.stopImmediatePropagation();
        setActiveItem(prev => prev !== null ? (prev === 0 ? playbookPages.length - 1 : prev - 1) : null);
      } else if (e.key === 'Escape') {
        e.stopPropagation();
        e.stopImmediatePropagation();
        setActiveItem(null);
      }
    };
    // Use capture phase so this runs BEFORE the global slide navigation listener in App.tsx
    window.addEventListener('keydown', handleKeyDown, { capture: true });
    return () => window.removeEventListener('keydown', handleKeyDown, { capture: true });
  }, [activeItem, playbookPages.length]);

  return (
    <SlideWrapper className="justify-center items-center h-full pt-16">
      <div className="max-w-[1700px] w-full px-8 md:px-16 relative h-full flex flex-col">
        <SectionTitle>The Playbook</SectionTitle>
        <Headline className="mb-8">
          <span className="font-pragmatica tracking-[-0.06em] text-4xl md:text-5xl uppercase">Operational</span>
          <br />
          <span className="font-serif italic text-3xl md:text-4xl text-sand/60">Blueprint.</span>
        </Headline>
        
        <div className="w-full flex-1 flex flex-col justify-center pb-8">
          <div className="grid grid-cols-4 md:grid-cols-[repeat(18,minmax(0,1fr))] gap-3 md:gap-4 lg:gap-5">
            {playbookPages.map((page, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.6 }}
                onClick={() => setActiveItem(i)}
                className={`relative cursor-pointer group aspect-[1080/1920] w-full bg-[#141109] rounded-lg md:rounded-xl overflow-hidden shadow-2xl border border-sand/10 hover:border-sand/50 transition-all hover:-translate-y-2 hover:shadow-sand/10 md:col-span-2 ${i === 9 ? 'md:col-start-2' : ''}`}
              >
                <ScaledPage>{page}</ScaledPage>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/0 transition-colors pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeItem !== null && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(24px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 md:p-12 bg-black/80"
            onClick={() => setActiveItem(null)}
          >
            {/* Left Navigation Area */}
            <div 
              className="absolute left-0 top-0 bottom-0 w-1/4 z-[110] flex items-center group/nav"
              style={{ cursor: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"32\" height=\"32\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 18l-6-6 6-6\"/></svg>'), pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                setActiveItem(prev => prev !== null ? (prev === 0 ? playbookPages.length - 1 : prev - 1) : null);
              }}
            >
              <div className="ml-12 opacity-0 group-hover/nav:opacity-100 transition-opacity bg-black/50 p-4 rounded-full border border-sand/20 text-sand">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
              </div>
            </div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative aspect-[1080/1920] h-full max-h-[90vh] bg-[#141109] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl @container cursor-default z-[105]"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0"
                >
                  <ScaledPage>{playbookPages[activeItem]}</ScaledPage>
                </motion.div>
              </AnimatePresence>
              <button 
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 md:top-8 md:right-8 w-12 h-12 bg-black/50 hover:bg-black/80 text-sand rounded-full flex items-center justify-center border border-sand/20 transition-colors z-[120] font-pragmatica text-xl"
              >
                ✕
              </button>
            </motion.div>

            {/* Right Navigation Area */}
            <div 
              className="absolute right-0 top-0 bottom-0 w-1/4 z-[110] flex items-center justify-end group/nav"
              style={{ cursor: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"32\" height=\"32\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18l6-6-6-6\"/></svg>'), pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                setActiveItem(prev => prev !== null ? (prev === playbookPages.length - 1 ? 0 : prev + 1) : null);
              }}
            >
              <div className="mr-12 opacity-0 group-hover/nav:opacity-100 transition-opacity bg-black/50 p-4 rounded-full border border-sand/20 text-sand">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SlideWrapper>
  );
};

const Slide9 = () => (
  <SlideWrapper className="justify-center items-center text-center">
    <SectionTitle>The Future State</SectionTitle>
    <Headline className="max-w-4xl mx-auto flex flex-col gap-2">
      <span className="font-serif italic text-6xl md:text-8xl text-sand/60">Refined.</span>
      <span className="font-pragmatica tracking-[-0.06em] text-6xl md:text-8xl uppercase">Operational.</span>
      <span className="font-serif italic text-6xl md:text-8xl text-sand/60">Cultural.</span>
    </Headline>
    <BodyText className="text-center mx-auto max-w-lg mt-12">
      A visually striking, technologically advanced, and culturally magnetic organization. Built for longevity.
    </BodyText>
  </SlideWrapper>
);

const Slide10 = () => (
  <SlideWrapper>
    <SectionTitle>The Roadmap</SectionTitle>
    <Headline className="mb-16 flex flex-col gap-2">
      <span className="font-pragmatica tracking-[-0.06em] text-5xl md:text-7xl uppercase">Implementation</span>
      <span className="font-serif italic text-4xl md:text-6xl text-sand/60">Architecture.</span>
    </Headline>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        { phase: "Phase I", title: "Foundation & Identity", time: "Months 1-3", desc: "Core brand redesign and operational audits." },
        { phase: "Phase II", title: "Systems Integration", time: "Months 4-6", desc: "Deploying tech infrastructure and optimized workflows." },
        { phase: "Phase III", title: "Cultural Rollout", time: "Months 7-9", desc: "External launch, talent acquisition sprint, and performance tuning." }
      ].map((step, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 + (i * 0.2), duration: 0.8 }}
          className="border-t border-sand/20 pt-6"
        >
          <div className="flex justify-between items-baseline mb-4">
            <span className="font-sans text-xs tracking-[0.2em] uppercase text-sand/50">{step.phase}</span>
            <span className="font-serif text-sm italic text-sand/40">{step.time}</span>
          </div>
          <h4 className="font-sans text-lg mb-2 text-sand">{step.title}</h4>
          <p className="font-sans text-sm text-sand/50 font-light leading-relaxed">{step.desc}</p>
        </motion.div>
      ))}
    </div>
  </SlideWrapper>
);

const VideoColumn = ({ vimeoId, youtubeId, placeholderImg }: { vimeoId?: string, youtubeId?: string, placeholderImg: string }) => (
  <div className="relative w-full h-full flex flex-col justify-center overflow-hidden group">
    {vimeoId ? (
      <iframe
        src={`https://player.vimeo.com/video/${vimeoId}?title=0&byline=0&portrait=0`}
        frameBorder="0"
        allow="autoplay; fullscreen; picture-in-picture"
        className="w-full aspect-video z-10 pointer-events-auto"
        allowFullScreen
      />
    ) : youtubeId ? (
      <div className="w-full aspect-video relative z-10">
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?controls=1&rel=0&modestbranding=1&playsinline=1`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 w-full h-full pointer-events-auto"
        />
      </div>
    ) : (
      <img 
        src={placeholderImg} 
        className="absolute inset-0 w-full h-full object-cover opacity-70 pointer-events-none" 
        alt="event visual" 
      />
    )}
  </div>
);

const SlideEvents = () => {
  return (
    <div className="fixed inset-0 z-0 flex pointer-events-auto">
      <div className="flex-1 border-r border-white/10 relative h-full">
        <VideoColumn youtubeId="IpSrrvNsnns" placeholderImg="https://images.unsplash.com/photo-1686861453864-9b2a22a97fc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb29uJTIwc3VyZmFjZSUyMHRleHR1cmV8ZW58MXx8fHwxNzc5MDMyMjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080" />
      </div>
      <div className="flex-1 border-r border-white/10 relative h-full">
        <VideoColumn youtubeId="V_cn-qy1FQA" placeholderImg="https://images.unsplash.com/photo-1454391304352-2bf4678b1a7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWxtJTIwdHJlZSUyMHNreXxlbnwxfHx8fDE3NzkwMzIyNDh8MA&ixlib=rb-4.1.0&q=80&w=1080" />
      </div>
      <div className="flex-1 relative h-full">
        <VideoColumn youtubeId="c-yE7EMza6Q" placeholderImg="https://images.unsplash.com/photo-1604715686140-d5bef96c8b9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbGFtcGluZyUyMGxhbmRzY2FwZSUyMG5hdHVyZXxlbnwxfHx8fDE3NzkwMzIyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080" />
      </div>
      
      {/* EVENTS Overlay Text */}
      <div className="absolute inset-0 pointer-events-none flex items-end justify-start overflow-hidden pb-8 md:pb-16 lg:pb-24">
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -bottom-8 md:-bottom-12 lg:-bottom-16 left-6 md:left-16 lg:left-24 text-white z-10"
        >
          <h1 className="font-pragmatica font-black uppercase tracking-[-0.04em] text-[15vw] leading-[0.8] whitespace-nowrap drop-shadow-2xl">
            Events
          </h1>
        </motion.div>
      </div>
    </div>
  );
};

const SlideTraining = () => {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  return (
    <SlideWrapper className="pl-12 md:pl-24 lg:pl-32 justify-center bg-black/10">
      <SectionTitle>Framework / Alignment</SectionTitle>
      <Headline className="mb-12 max-w-5xl">
        <span className="block font-pragmatica uppercase tracking-[-0.04em] text-6xl md:text-7xl lg:text-8xl">Uncompromising</span>
        <span className="block font-serif italic text-sand/60 mt-2">Standards.</span>
      </Headline>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 max-w-6xl mt-16 border-t border-sand/20 pt-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 cursor-pointer group"
          onClick={() => setActiveModal('training')}
        >
          <div className="text-sand/30 font-pragmatica text-xs mb-2 transition-colors group-hover:text-sand/80">01 / VIEW</div>
          <h4 className="font-pragmatica uppercase text-sand tracking-widest text-sm font-bold group-hover:text-white transition-colors">Training</h4>
          <p className="font-sans text-sm leading-relaxed text-sand/60 max-w-[16rem] group-hover:text-sand/90 transition-colors">
            Absolute alignment across all tiers. We do not hope for competence; we engineer it through relentless, systematic preparation.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 cursor-pointer group"
          onClick={() => setActiveModal('compliance')}
        >
          <div className="text-sand/30 font-pragmatica text-xs mb-2 transition-colors group-hover:text-sand/80">02 / VIEW</div>
          <h4 className="font-pragmatica uppercase text-sand tracking-widest text-sm font-bold group-hover:text-white transition-colors">Compliance</h4>
          <p className="font-sans text-sm leading-relaxed text-sand/60 max-w-[16rem] group-hover:text-sand/90 transition-colors">
            Zero margin for error. Operating at the highest standards isn't a recommendation, it is the foundational metric of our infrastructure.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 cursor-pointer group"
          onClick={() => setActiveModal('ethics')}
        >
          <div className="text-sand/30 font-pragmatica text-xs mb-2 transition-colors group-hover:text-sand/80">03 / VIEW</div>
          <h4 className="font-pragmatica uppercase text-sand tracking-widest text-sm font-bold group-hover:text-white transition-colors">Ethics</h4>
          <p className="font-sans text-sm leading-relaxed text-sand/60 max-w-[16rem] group-hover:text-sand/90 transition-colors">
            Integrity as a growth lever. Trust is the currency of scale, and our moral framework dictates every interaction.
          </p>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(24px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 md:p-12 bg-black/80 pointer-events-auto"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={`relative aspect-video w-[80vw] max-w-5xl bg-[#141109] rounded-xl overflow-hidden shadow-2xl border border-white/10`}
              onClick={(e) => e.stopPropagation()}
            >
              {activeModal === 'training' && (
                <div className="w-full h-full relative bg-black flex flex-col md:flex-row">
                  <div className="w-full md:w-1/2 h-64 md:h-full relative">
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src="https://www.youtube.com/embed/UVYfvuOyUNc?autoplay=1&modestbranding=1&rel=0&controls=1"
                      title="Training Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                  <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center text-left bg-[#141109]">
                    <h3 className="font-pragmatica text-4xl md:text-5xl text-sand mb-6 uppercase tracking-tight">Training</h3>
                    <p className="text-sand/60 text-lg font-sans leading-relaxed">
                      Absolute alignment across all tiers. We do not hope for competence; we engineer it through relentless, systematic preparation. Our training modules are designed to push individuals beyond their perceived limits, creating a workforce that executes flawlessly under pressure.
                    </p>
                  </div>
                </div>
              )}
              {activeModal === 'compliance' && (
                <div className="w-full h-full relative bg-[#141109] flex flex-col md:flex-row">
                  <div className="md:w-1/2 h-64 md:h-full relative bg-[url('https://images.unsplash.com/photo-1603786420263-ad59136a7409?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBibHVyJTIwbW90aW9uJTIwcGVvcGxlJTIwbXV0ZWR8ZW58MXx8fHwxNzc5MDI2MzU3fDA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center">
                  </div>
                  <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center text-left">
                    <h3 className="font-pragmatica text-4xl md:text-5xl text-sand mb-6 uppercase tracking-tight">Compliance</h3>
                    <p className="text-sand/60 text-lg font-sans leading-relaxed">
                      Zero margin for error. Operating at the highest standards isn't a recommendation, it is the foundational metric of our infrastructure. Full compliance frameworks ensure scalable, risk-free environments across all operations.
                    </p>
                  </div>
                </div>
              )}
              {activeModal === 'ethics' && (
                <div className="w-full h-full relative bg-[#141109] flex flex-col md:flex-row">
                  <div className="md:w-1/2 h-64 md:h-full relative bg-[url('https://images.unsplash.com/photo-1766477406383-34e0773be664?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHBhdGglMjBzdGFpcmNhc2UlMjBzdG9uZSUyMG1pbmltYWx8ZW58MXx8fHwxNzc5MDI2MzYyfDA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center">
                  </div>
                  <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center text-left">
                    <h3 className="font-pragmatica text-4xl md:text-5xl text-sand mb-6 uppercase tracking-tight">Ethics</h3>
                    <p className="text-sand/60 text-lg font-sans leading-relaxed">
                      Integrity as a growth lever. Trust is the currency of scale, and our moral framework dictates every interaction. Our ethical baselines form the ultimate defensive moat against organizational decay.
                    </p>
                  </div>
                </div>
              )}

              <button 
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 w-12 h-12 bg-black/50 hover:bg-black/80 text-sand rounded-full flex items-center justify-center border border-sand/20 transition-colors z-[120] font-pragmatica text-xl pointer-events-auto"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SlideWrapper>
  );
};

const Slide11 = () => (
  <SlideWrapper className="items-center text-center justify-center">
    <Headline className="max-w-4xl mx-auto flex flex-col gap-2 items-center">
      <span className="font-pragmatica tracking-[-0.06em] text-4xl md:text-6xl text-center uppercase">The next era will not be inherited.</span>
      <span className="font-serif italic text-3xl md:text-5xl text-sand/60">It will be designed.</span>
    </Headline>
    <BodyText className="text-center mx-auto mt-16 font-medium tracking-widest uppercase text-xs">
      Build systems people believe in.
    </BodyText>
  </SlideWrapper>
);


// --- Slide Data ---

const frictionImage = "https://images.unsplash.com/photo-1603786420263-ad59136a7409?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBibHVyJTIwbW90aW9uJTIwcGVvcGxlJTIwbXV0ZWR8ZW58MXx8fHwxNzc5MDI2MzU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const problemImage = "https://images.unsplash.com/photo-1766477406383-34e0773be664?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHBhdGglMjBzdGFpcmNhc2UlMjBzdG9uZSUyMG1pbmltYWx8ZW58MXx8fHwxNzc5MDI2MzYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const techImage = "https://images.unsplash.com/photo-1567919915541-dd35562ae895?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBlYXJ0aCUyMHRvbmUlMjBhYnN0cmFjdCUyMGx1eHVyeXxlbnwxfHx8fDE3NzkwMjkzNDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const techOverhaulImage = "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBtaW5pbWFsJTIwZGFyayUyMHN0b25lJTIwdGV4dHVyZXxlbnwxfHx8fDE3NzkwMjkzNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const playbookImage = "https://images.unsplash.com/photo-1668713239048-0746aac1fec1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwbWluaW1hbCUyMGx1eHVyeSUyMG5vdGVib29rfGVufDF8fHx8MTc3OTAyOTU4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

export const slides = [
  { component: Slide1, image: "https://images.unsplash.com/photo-1775244560161-971ba4947e25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG1pbmltYWxpc3QlMjBhcmNoaXRlY3R1cmUlMjBtb29keSUyMHN0b25lfGVufDF8fHx8MTc3OTAyNjM1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { component: Slide2, image: frictionImage, groupKey: "friction" },
  { component: Slide2Tech, image: frictionImage, groupKey: "friction" },
  { component: Slide2Ops, image: frictionImage, groupKey: "friction" },
  { component: Slide2Perf, image: frictionImage, groupKey: "friction" },
  { component: Slide2Recruiting, image: frictionImage, groupKey: "friction" },
  { component: Slide2Brand, image: frictionImage, groupKey: "friction" },
  { component: Slide8, image: problemImage, groupKey: "problem" },
  { component: Slide8Tech, image: problemImage, groupKey: "problem" },
  { component: Slide8Scale, image: problemImage, groupKey: "problem" },
  { component: Slide8Rep, image: problemImage, groupKey: "problem" },
  { component: Slide8Acq, image: problemImage, groupKey: "problem" },
  { component: Slide8Comm, image: problemImage, groupKey: "problem" },
  { component: SlideTechCover, image: techImage },
  { component: SlideTechOverhaul, image: techOverhaulImage },
  { component: SlidePlaybookGrid, image: playbookImage },
  { component: SlideEvents, image: "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZGFyayUyMHNsYXRlJTIwdGV4dHVyZXxlbnwxfHx8fDE3NzkwMzQxOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080", hideGrain: true },
  { component: SlideTraining, image: "https://images.unsplash.com/photo-1565626424178-c699f6601afd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBtaW5pbWFsJTIwYnJ1dGFsaXN0JTIwY29uY3JldGUlMjBkYXJrfGVufDF8fHx8MTc3OTAzNDYwNXww&ixlib=rb-4.1.0&q=80&w=1080" },
  { component: Slide3, image: "https://images.unsplash.com/photo-1686806374120-e7ae3f19801d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWlldCUyMGx1eHVyeSUyMHRleHR1cmUlMjBmYWJyaWMlMjBjcmVhbXxlbnwxfHx8fDE3NzkwMjYzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { component: Slide9, image: "https://images.unsplash.com/photo-1664280561921-ce3e0eeb6783?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmUlMjBjaXR5JTIwYXJjaGl0ZWN0dXJlJTIwYWJzdHJhY3QlMjBmb2d8ZW58MXx8fHwxNzc5MDI2MzYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { component: Slide10, image: "https://images.unsplash.com/photo-1635776062360-af423602aff3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGxpZ2h0JTIwc2hhZG93JTIwZ3JhZGllbnQlMjBncmFpbnxlbnwxfHx8fDE3NzkwMjYzNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { component: Slide11, image: "https://images.unsplash.com/photo-1764070254156-428b7dc3073f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGZseWluZyUyMGJpcmQlMjBzaWxob3VldHRlJTIwbWluaW1hbGlzbSUyMHNreXxlbnwxfHx8fDE3NzkwMjYzNjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" }
];
