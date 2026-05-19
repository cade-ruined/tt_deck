import { ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import React, { useState, useMemo, useRef, useEffect } from "react";
import { SlideMediaFrame } from "./SlideNavigationContext";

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
      <span className="font-pragmatica tracking-[-0.06em] uppercase text-5xl md:text-7xl">You are not refreshing a brand.</span>
      <span className="font-serif italic text-4xl md:text-6xl text-sand/60">You are rebuilding an ecosystem.</span>
    </Headline>
    <BodyText className="text-center mx-auto mt-12 text-sand/50">
      The future belongs to systems that feel human. Doing things the old way isn't enough anymore. Brands that survive must grow emotionally and operationally.
    </BodyText>
  </SlideWrapper>
);

const surveyInsights = {
  "Communication Breakdown": {
    question: "Is company vision and direction clearly communicated across the organization?",
    insight: "Your team wants a clearer line from leadership to the field. When updates get stuck between HQ and reps, alignment slips and people feel out of the loop.",
    whatElse: [
      "Vision not yet communicated",
      "Not enough communication of vision",
      "Communication breaks down between sales and ops",
      "Info passed through human resources rather than direct channels",
    ],
  },
  "Customer Acquisition": {
    question: "How do you acquire customers today, and where are the gaps in marketing?",
    insight: "Door-to-door is doing the heavy lifting today, with limited inbound or diversified channels. There is a real opportunity to build marketing that brings leads to you—not just the other way around.",
    whatElse: [
      "Door to door",
      "Door knocking and lead generation",
      "All gaps! (marketing)",
      "Not really (inbound leads)",
      "No (inbound leads)",
    ],
  },
  "Rep Retention": {
    question: "Why do reps leave, and what attracts people to join?",
    insight: "Reps shared that pay, support, and tools matter when they decide to stay or go. Many also want more balance and clearer support from leadership.",
    whatElse: [
      "Compensation and support (why reps leave)",
      "Not making sales (why reps leave)",
      "Reps think we push hard",
      "High earning (what attracts reps)",
    ],
  },
  "Scaling Infrastructure": {
    question: "What is your biggest concern as the organization grows?",
    insight: "Growth is on the roadmap, but teams worry today's systems may not hold up at the next level. The foundation is there—it just needs to be built for what's coming.",
    whatElse: [
      "Scaling (biggest concern)",
      "Scale (biggest concern)",
      "Installation crews and licensing (expansion concerns)",
      "Nothing (what's missing to become elite)",
    ],
  },
  "Tech Standardization": {
    question: "What tools power your sales operation, and where is automation lacking?",
    insight: "Salesforce is in place, but automation is still early or inconsistent. With the right setup, the tools you already have can do much more of the work.",
    whatElse: [
      "Salesforce (CRM)",
      "Salesforce and terros",
      "Limited, on needed basis (automation)",
      "Unknown (automation)",
    ],
  },
} as const;

type AuditThemeKey = keyof typeof surveyInsights;

const deliverableCategories = [
  {
    title: "Technology",
    auditThemes: ["Tech Standardization"] as AuditThemeKey[],
    items: [
      "Lead Management",
      "Customer Management",
      "Onboarding Tools",
      "Recruit Tracking",
      "Resource center (HQ Culture)",
      "Academy",
      "News Feed",
      "Blitzing infrastructure",
      "Dashboard",
      "Reporting",
      "Appointment Calendarization",
      "Geo mapping",
      "Routing",
      "KPI's"
    ]
  },
  {
    title: "Operations & Comm",
    auditThemes: ["Scaling Infrastructure", "Communication Breakdown"] as AuditThemeKey[],
    items: [
      "Standard operating procedures",
      "Playbooks",
      "Path to progression",
      "Payscales/Override structures",
      "Onboarding Flow",
      "Company Hierarchy",
      "Company Directory",
      "Events",
      "HQ Culture"
    ]
  },
  {
    title: "Performance",
    auditThemes: ["Rep Retention"] as AuditThemeKey[],
    items: [
      "Competitions",
      "Incentives",
      "Reward System",
      "Leaderboards",
      "Recognition",
      "Gamification (Badges, Tokens, Records, Accolades)",
      "Profiles",
      "Training (Solar 101, Dialer Flow, D2D Setting, Closing Flow, General Sales)"
    ]
  },
  {
    title: "Recruiting",
    auditThemes: ["Customer Acquisition"] as AuditThemeKey[],
    items: [
      "Social Media",
      "Landing Pages",
      "Videos/Ads",
      "Funnel Playbook"
    ]
  },
  {
    title: "Brand",
    auditThemes: [] as AuditThemeKey[],
    items: [
      "Logo",
      "Color system",
      "Font system",
      "Voice/Tone",
      "Launch video",
      "Customer facing brand",
      "Rep facing brand",
      "Design system (for technology)",
      "Company Store",
      "Video Library",
      "Photo Library",
      "Brand Assets"
    ]
  }
];

const getDeliverableItems = (title: string) =>
  deliverableCategories.find((category) => category.title === title)?.items ?? [];

const implementationPhases = [
  {
    phase: "Phase I",
    title: "Down Payment",
    payment: "$250K",
    items: [
      "Engagement kickoff",
      "Discovery & alignment",
      "Audit synthesis",
      "Roadmap activation",
    ],
  },
  {
    phase: "Phase II",
    title: "Brand",
    payment: "$250K",
    items: getDeliverableItems("Brand"),
  },
  {
    phase: "Phase III",
    title: "Recruiting",
    payment: "$250K",
    items: getDeliverableItems("Recruiting"),
  },
  {
    phase: "Phase IV",
    title: "Training",
    payment: "$250K",
    items: getDeliverableItems("Performance"),
  },
  {
    phase: "Phase V",
    title: "Tech & Deployment",
    payment: "$250K",
    items: [...getDeliverableItems("Technology"), ...getDeliverableItems("Operations & Comm")],
  },
];

const SlideProvenValue = () => {
  const performanceSnapshot = [
    { label: "Projected Rep Count", value: "~40 reps" },
    { label: "Deals Sold", value: "55+ deals" },
    { label: "Projected Installations", value: "~80 installs" },
    { label: "Net Margin / Install", value: "~$9,000" },
    { label: "Projected Net Margin", value: "~$720,000+" },
  ];

  return (
    <SlideWrapper className="items-center justify-center max-w-5xl mx-auto">
      <SectionTitle>Proven Traction</SectionTitle>
      <Headline className="max-w-4xl mx-auto flex flex-col gap-2 text-center">
        <span className="font-pragmatica tracking-[-0.06em] uppercase text-5xl md:text-7xl">Already Delivering</span>
      </Headline>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="w-full max-w-2xl mt-12 md:mt-16 border border-sand/10 bg-black/20"
      >
        <div className="px-6 md:px-8 py-4 border-b border-sand/10">
          <h4 className="font-pragmatica uppercase text-sand tracking-[0.2em] text-xs md:text-sm text-center">
            Current Performance Snapshot
          </h4>
        </div>
        <div className="divide-y divide-sand/10">
          {performanceSnapshot.map((row, i) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + i * 0.08, duration: 0.5 }}
              className="grid grid-cols-2 gap-4 px-6 md:px-8 py-4 md:py-5 items-center"
            >
              <span className="font-sans text-sm md:text-base text-sand/60 text-left">{row.label}</span>
              <span className="font-serif text-lg md:text-xl text-sand text-right tabular-nums">{row.value}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <BodyText className="text-center mx-auto mt-10 md:mt-12 text-sand/50 max-w-xl">
        We aren't just talking about theory. We have already built a salesforce of reps that is actively delivering results, proving that this culture of execution works in the real world.
      </BodyText>
    </SlideWrapper>
  );
};

const SlideConservativeScale = () => {
  const scaleRows = [
    { reps: "20", installs: "40", margin: "$4.3M" },
    { reps: "40", installs: "80", margin: "$8.6M" },
    { reps: "60", installs: "105", margin: "$11.3M" },
    { reps: "80", installs: "125", margin: "$13.5M" },
    { reps: "100", installs: "140", margin: "$15.1M" },
    { reps: "150", installs: "185", margin: "$20.0M" },
    { reps: "200", installs: "220", margin: "$23.7M" },
    { reps: "250", installs: "250", margin: "$27.0M" },
    { reps: "300", installs: "275", margin: "$29.7M" },
  ];

  return (
    <SlideWrapper className="items-center justify-center max-w-6xl mx-auto">
      <SectionTitle>Scale Model</SectionTitle>
      <Headline className="max-w-4xl mx-auto flex flex-col gap-2 text-center">
        <span className="font-pragmatica tracking-[-0.06em] uppercase text-4xl md:text-6xl">Conservative</span>
        <span className="font-serif italic text-3xl md:text-5xl text-sand/60">Scale Model.</span>
      </Headline>

      <BodyText className="text-center mx-auto mt-8 text-sand/50 max-w-2xl text-base md:text-lg">
        These projections intentionally assume operational dilution as organizational scale increases.
      </BodyText>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="w-full max-w-4xl mt-10 md:mt-12 border border-sand/10 bg-black/20"
      >
        <div className="grid grid-cols-3 gap-4 px-4 md:px-6 py-4 border-b border-sand/10">
          <span className="font-pragmatica uppercase text-sand/70 tracking-[0.15em] text-[0.6rem] md:text-xs text-center">Rep Count</span>
          <span className="font-pragmatica uppercase text-sand/70 tracking-[0.15em] text-[0.6rem] md:text-xs text-center">Installs / Month</span>
          <span className="font-pragmatica uppercase text-sand/70 tracking-[0.15em] text-[0.6rem] md:text-xs text-center">Annual Net Margin</span>
        </div>
        <div className="divide-y divide-sand/10">
          {scaleRows.map((row, i) => (
            <motion.div
              key={row.reps}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.65 + i * 0.05, duration: 0.5 }}
              className="grid grid-cols-3 gap-4 px-4 md:px-6 py-3 md:py-4 items-center"
            >
              <span className="font-sans text-sm md:text-base text-sand/60 text-center tabular-nums">{row.reps}</span>
              <span className="font-sans text-sm md:text-base text-sand/60 text-center tabular-nums">{row.installs}</span>
              <span className="font-serif text-base md:text-lg text-sand text-center tabular-nums">{row.margin}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SlideWrapper>
  );
};

const Slide2Base = ({ activeModal }: { activeModal?: string }) => {
  const isStatic = activeModal !== undefined;
  
  const modals = {
    "Technology": "To move past old limits, you need a headless, microservices-led setup. This ensures smooth experiences everywhere, fast deployment of smart AI tools, and strong data systems that remain invisible to the consumer while giving your teams massive power.",
    "Operations": "Growth brings complexity; good design removes it. You must audit and rebuild your systems to remove operational drag. By centralizing communication and aligning supply with creative output, you can move as fast as a startup but with the precision of a large enterprise.",
    "Performance": "Vanity metrics don't matter anymore. Your performance approach must focus on quality acquisition and keeping people around. By using advanced models, you optimize for lifetime value and brand strength, making sure every dollar spent builds the brand up rather than watering it down.",
    "Recruiting": "From performance and execution to operations and creative, every layer is designed to create clarity, momentum, and belief across the organization—turning companies into places top talent recognizes, trusts, and wants to be part of.",
    "Brand": "You are removing the noise. Your brand is moving from reactive marketing to creating cultural gravity. Using muted colors, disciplined text, and cinematic stories, you create space—letting your product and community become the main focus."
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

const Slide8Base = ({ activeModal }: { activeModal?: string }) => {
  const isStatic = activeModal !== undefined;

  const activeInsight = activeModal ? surveyInsights[activeModal as keyof typeof surveyInsights] : null;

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
            The data highlights a few clear opportunities in communication, marketing, and systems—worth addressing before you grow.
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
            {Object.keys(surveyInsights).map((item, i) => (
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
        {activeModal && activeInsight && (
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
              className="bg-washed-black border border-sand/10 max-w-3xl w-full p-10 md:p-16 relative shadow-2xl flex flex-col items-start text-left max-h-[85vh] overflow-y-auto"
            >
              <h4 className="font-pragmatica tracking-[-0.04em] text-3xl md:text-5xl text-sand uppercase mb-8">{activeModal}</h4>

              <div className="space-y-8 w-full">
                <div>
                  <p className="font-pragmatica uppercase text-sand/50 tracking-[0.2em] text-xs mb-3">The Question</p>
                  <p className="font-serif italic text-xl md:text-2xl text-sand/80 leading-relaxed">{activeInsight.question}</p>
                </div>

                <div className="border-t border-sand/10 pt-8">
                  <p className="font-pragmatica uppercase text-sand/50 tracking-[0.2em] text-xs mb-3">What We Heard</p>
                  <p className="font-sans text-sand/70 leading-relaxed text-base md:text-lg">{activeInsight.insight}</p>
                </div>

                <div className="border-t border-sand/10 pt-8">
                  <p className="font-pragmatica uppercase text-sand/50 tracking-[0.2em] text-xs mb-4">What Else?</p>
                  <ul className="space-y-3">
                    {activeInsight.whatElse.map((quote) => (
                      <li key={quote} className="font-sans text-sm md:text-base text-sand/60 flex items-start leading-relaxed">
                        <span className="text-sand/30 mr-3 mt-1.5 text-[10px]">■</span>
                        <span className="italic">"{quote}"</span>
                      </li>
                    ))}
                  </ul>
                </div>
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
      Replacing messy third-party tools with one fast, unified platform built just for how you work and grow.
    </BodyText>
  </SlideWrapper>
);

const SlideTechOverhaul = () => (
  <SlideWrapper>
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
      <div className="lg:col-span-4 z-10">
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
          Simple tracking and gamification. You will launch a custom mobile app that turns daily work into an engaging, rewarding experience for your teams.
        </motion.p>
        <List items={["Field Execution", "Training", "Recruiting", "Communication", "Culture", "Performance Visibility"]} className="mt-12 grid grid-cols-2 gap-x-4" />
      </div>
      <div className="lg:col-span-8 flex justify-center items-center relative h-full min-h-[600px]">
        {/* Left iPhone - Straight */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-1/2 -translate-x-[120%] z-20 origin-center scale-[0.75] md:scale-[0.85] xl:scale-[0.9] hover:z-40 transition-transform duration-500 hover:scale-[0.95]"
        >
          <img 
            src="/phone4.png" 
            alt="App Screen 4" 
            className="h-[600px] w-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]" 
          />
        </motion.div>

        {/* Center iPhone - Straight */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-1/2 -translate-x-[30%] z-30 origin-center scale-[0.8] md:scale-[0.9] xl:scale-[1.0] hover:z-40 transition-transform duration-500 hover:scale-[1.05]"
        >
          <img 
            src="/phone2.png" 
            alt="App Screen 2" 
            className="h-[600px] w-auto object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.9)]" 
          />
        </motion.div>

        {/* Right Stack - Back Off-Axis */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.1, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-1/2 translate-x-[25%] z-10 origin-center scale-[0.65] md:scale-[0.75] xl:scale-[0.8] hover:z-40 transition-transform duration-500 hover:scale-[0.85] -mt-12"
        >
          <img 
            src="/phone1.png" 
            alt="App Screen 1" 
            className="h-[600px] w-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]" 
          />
        </motion.div>

        {/* Right Stack - Front Off-Axis */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-1/2 translate-x-[55%] z-20 origin-center scale-[0.7] md:scale-[0.8] xl:scale-[0.9] hover:z-40 transition-transform duration-500 hover:scale-[0.95] mt-16"
        >
          <img 
            src="/phone3.png" 
            alt="App Screen 3" 
            className="h-[600px] w-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]" 
          />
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
    "/playbook-1.png",
    "/playbook-2.png",
    "/playbook-3.png",
    "/playbook-4.png",
    "/playbook-5.png",
    "/playbook-6.png",
    "/playbook-7.png",
    "/playbook-8.png",
    "/playbook-9.png",
    "/playbook-10.png",
    "/playbook-11.png",
    "/playbook-12.png",
    "/playbook-13.png",
    "/playbook-14.png",
    "/playbook-15.png",
    "/playbook-16.png"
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
                className={`relative cursor-pointer group aspect-[1080/1920] w-full bg-[#141109] rounded-lg md:rounded-xl overflow-hidden shadow-2xl border border-sand/10 hover:border-sand/50 transition-all hover:-translate-y-2 hover:shadow-sand/10 md:col-span-2 ${i === 9 ? 'md:col-start-3' : ''}`}
              >
                <img src={page} alt={`Playbook ${i + 1}`} className="w-full h-full object-cover" />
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
                  <img src={playbookPages[activeItem]} alt={`Playbook ${activeItem + 1}`} className="w-full h-full object-contain" />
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
      A beautiful, advanced, and culturally strong organization. Built to last.
    </BodyText>
  </SlideWrapper>
);

const SlideDeliverables = () => {
  return (
    <SlideWrapper className="justify-center items-center">
      <div className="max-w-[1700px] w-full px-8 md:px-16 pt-12">
        <SectionTitle>Deliverables</SectionTitle>
        <Headline className="mb-12 flex flex-col gap-2">
          <span className="font-pragmatica tracking-[-0.06em] text-5xl md:text-7xl uppercase">The Complete</span>
          <span className="font-serif italic text-4xl md:text-6xl text-sand/60">Ecosystem.</span>
        </Headline>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
          {deliverableCategories.map((category, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (i * 0.1), duration: 0.8 }}
              className="flex flex-col"
            >
              <h4 className="font-pragmatica uppercase text-sand tracking-widest text-sm font-bold mb-4 border-b border-sand/20 pb-4">{category.title}</h4>

              {category.auditThemes.length > 0 && category.auditThemes.map((themeKey) => {
                const theme = surveyInsights[themeKey];
                return (
                  <div key={themeKey} className="mb-6 pb-6 border-b border-sand/10">
                    <p className="font-sans text-[0.6rem] tracking-[0.15em] uppercase text-sand/40 mb-2">From the audit</p>
                    <p className="font-sans text-xs text-sand/50 leading-relaxed mb-3">{theme.insight}</p>
                    <ul className="flex flex-col gap-2">
                      {theme.whatElse.map((point) => (
                        <li key={point} className="font-sans text-xs text-sand/60 flex items-start leading-snug italic">
                          <span className="text-sand/25 mr-2 mt-0.5 text-[8px]">■</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}

              <ul className="flex flex-col gap-3">
                {category.items.map((item, j) => (
                  <motion.li 
                    key={j}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + (i * 0.1) + (j * 0.05), duration: 0.5 }}
                    className="font-sans text-sm text-sand/70 flex items-start leading-tight"
                  >
                    <span className="text-sand/30 mr-2 mt-1 text-[10px]">■</span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
};

const Slide10 = () => (
  <SlideWrapper className="overflow-hidden min-h-0">
    <div className="w-full min-h-0 overflow-hidden [&_h3]:mb-4">
      <SectionTitle>Investment</SectionTitle>
      <Headline className="mb-5 md:mb-6 flex flex-col gap-1 shrink-0">
        <span className="font-pragmatica tracking-[-0.06em] text-4xl md:text-5xl lg:text-6xl uppercase">Implementation</span>
        <span className="font-serif italic text-3xl md:text-4xl lg:text-5xl text-sand/60">Phases.</span>
      </Headline>

      <div className="grid grid-cols-5 w-full border border-sand/15 rounded-lg overflow-hidden">
        {implementationPhases.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 + i * 0.08, duration: 0.7 }}
            className={`flex flex-col min-w-0 px-2.5 py-3 md:px-3 md:py-3.5 lg:px-4 lg:py-4 ${i > 0 ? "border-l border-sand/15" : ""}`}
          >
            <div className="mb-2 shrink-0 border-b border-sand/10 pb-2">
              <span className="font-sans text-[9px] md:text-[10px] tracking-[0.15em] uppercase text-sand/45 block mb-0.5">
                {step.phase}
              </span>
              <div className="flex items-baseline justify-between gap-1.5">
                <h4 className="font-sans text-[11px] md:text-xs lg:text-sm text-sand font-medium leading-tight">
                  {step.title}
                </h4>
                <span className="font-serif text-sm md:text-base lg:text-xl text-sand font-light shrink-0">
                  {step.payment}
                </span>
              </div>
            </div>
            <ul
              className={`grid gap-x-2 gap-y-0.5 ${
                step.items.length > 6 ? "grid-cols-2" : "grid-cols-1"
              }`}
            >
              {step.items.map((item) => (
                <li
                  key={item}
                  className="font-sans text-[9px] md:text-[10px] lg:text-[11px] text-sand/55 leading-[1.25] flex items-start gap-1"
                >
                  <span className="text-sand/20 shrink-0">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </SlideWrapper>
);

const VideoColumn = ({ vimeoId, youtubeId, placeholderImg }: { vimeoId?: string, youtubeId?: string, placeholderImg: string }) => (
  <div className="relative w-full h-full flex flex-col justify-center overflow-hidden group bg-black/40">
    {vimeoId ? (
      <iframe
        src={`https://player.vimeo.com/video/${vimeoId}?title=0&byline=0&portrait=0`}
        frameBorder="0"
        allow="autoplay; fullscreen; picture-in-picture"
        className="w-full h-full z-10 pointer-events-auto"
        allowFullScreen
      />
    ) : youtubeId ? (
      <div className="w-full h-full relative z-10">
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
    <SlideMediaFrame>
    <motion.div className="absolute inset-0 p-6 md:p-10 lg:p-16 flex bg-[#0a0a0a]">
      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 md:gap-6 lg:gap-8 w-full h-full">
        {/* Large Main Video */}
        <div className="md:col-span-2 md:row-span-2 relative rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <VideoColumn youtubeId="M2ceS_y30M8" placeholderImg="https://images.unsplash.com/photo-1686861453864-9b2a22a97fc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb29uJTIwc3VyZmFjZSUyMHRleHR1cmV8ZW58MXx8fHwxNzc5MDMyMjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080" />
        </div>
        {/* Top Right Video */}
        <div className="relative rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 shadow-xl hidden md:block">
          <VideoColumn youtubeId="V_cn-qy1FQA" placeholderImg="https://images.unsplash.com/photo-1454391304352-2bf4678b1a7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWxtJTIwdHJlZSUyMHNreXxlbnwxfHx8fDE3NzkwMzIyNDh8MA&ixlib=rb-4.1.0&q=80&w=1080" />
        </div>
        {/* Bottom Right Video */}
        <div className="relative rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 shadow-xl hidden md:block">
          <VideoColumn youtubeId="c-yE7EMza6Q" placeholderImg="https://images.unsplash.com/photo-1604715686140-d5bef96c8b9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbGFtcGluZyUyMGxhbmRzY2FwZSUyMG5hdHVyZXxlbnwxfHx8fDE3NzkwMzIyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080" />
        </div>
      </div>
      
      {/* EVENTS Overlay Text */}
      <div className="absolute inset-0 pointer-events-none flex items-end justify-center md:justify-start overflow-hidden pb-10 md:pb-16 lg:pb-20">
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -bottom-4 md:-bottom-8 lg:-bottom-12 left-0 w-full md:w-auto md:left-12 lg:left-24 text-center md:text-left text-white z-20"
        >
          <h1 className="font-pragmatica font-black uppercase tracking-[-0.04em] text-[20vw] md:text-[16vw] leading-[0.8] whitespace-nowrap drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)] opacity-95">
            Events
          </h1>
        </motion.div>
      </div>
    </motion.div>
    </SlideMediaFrame>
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
            Complete alignment across the field. In high-volume sales organizations, consistency is not optional. You will build structured training systems that standardize communication, reinforce expectations, and create repeatable performance across every market and team.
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
            Operational discipline at scale. As organizations grow, legal exposure grows with them. Clear processes, documented systems, and controlled communication reduce risk, strengthen accountability, and create infrastructure designed to support long-term scalability.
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
            Trust is infrastructure. Sustainable growth depends on operating with transparency, accountability, and consistency across every customer interaction. Strong ethical standards protect the brand, strengthen retention, and create the credibility required to scale responsibly.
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
              className={`relative aspect-video w-[80vw] max-w-5xl bg-[#141109] rounded-xl overflow-hidden shadow-2xl border border-white/10 pointer-events-auto`}
              onClick={(e) => e.stopPropagation()}
            >
              {activeModal === 'training' && (
                <div className="w-full h-full relative bg-black flex flex-col md:flex-row pointer-events-auto">
                  <div className="w-full md:w-1/2 h-64 md:h-full relative">
                    <iframe
                      className="absolute inset-0 w-full h-full pointer-events-auto"
                      src="https://www.youtube.com/embed/JYgrwDcq-xY?controls=1&rel=0&modestbranding=1&playsinline=1"
                      title="Training Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                  <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center text-left bg-[#141109] pointer-events-none">
                    <h3 className="font-pragmatica text-4xl md:text-5xl text-sand mb-6 uppercase tracking-tight">Training</h3>
                    <p className="text-sand/60 text-lg font-sans leading-relaxed">
                      Complete alignment across the field. In high-volume sales organizations, consistency is not optional. You will build structured training systems that standardize communication, reinforce expectations, and create repeatable performance across every market and team.
                    </p>
                  </div>
                </div>
              )}
              {activeModal === 'compliance' && (
                <div className="w-full h-full relative bg-[#141109] flex flex-col md:flex-row">
                  <div className="md:w-1/2 h-64 md:h-full relative bg-[url('/compliance-modal.png')] bg-contain bg-no-repeat bg-center">
                  </div>
                  <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center text-left">
                    <h3 className="font-pragmatica text-4xl md:text-5xl text-sand mb-6 uppercase tracking-tight">Compliance</h3>
                    <p className="text-sand/60 text-lg font-sans leading-relaxed">
                      Operational discipline at scale. As organizations grow, legal exposure grows with them. Clear processes, documented systems, and controlled communication reduce risk, strengthen accountability, and create infrastructure designed to support long-term scalability.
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
                      Trust is infrastructure. Sustainable growth depends on operating with transparency, accountability, and consistency across every customer interaction. Strong ethical standards protect the brand, strengthen retention, and create the credibility required to scale responsibly.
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

const SlideTeam = () => (
  <SlideWrapper>
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center h-full">
      <div className="lg:col-span-5">
        <SectionTitle>The Architects</SectionTitle>
        <Headline className="flex flex-col">
          <span className="font-pragmatica tracking-[-0.06em] text-5xl md:text-7xl uppercase leading-[0.9]">A Culture of</span>
          <span className="font-serif italic text-4xl md:text-6xl text-sand/60 leading-[0.9] -mt-1 md:-mt-2">Execution.</span>
        </Headline>
        <BodyText className="max-w-md !mt-6">
          From performance and execution to operations and creative, every layer is designed to create clarity, momentum, and belief across the organization—turning companies into places top talent recognizes, trusts, and wants to be part of.
        </BodyText>
      </div>
      <div className="lg:col-span-7 flex flex-col justify-center">
        <div className="grid grid-cols-2 gap-3 md:gap-4 max-w-[24rem] lg:max-w-[26rem] mx-auto w-full">
          <div className="flex flex-col gap-3 md:gap-4">
            {/* Tyler */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col gap-3 group"
            >
              <div className="aspect-[4/5] rounded-xl overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-700 bg-white/5">
                <img src="/tyler.png" alt="Tyler" className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div>
                <h4 className="font-pragmatica uppercase text-sand tracking-wide text-base md:text-lg font-bold">Tyler</h4>
                <p className="font-serif italic text-sm md:text-base text-sand/50 mt-0.5">Performance</p>
              </div>
            </motion.div>

            {/* Libby */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col gap-3 group"
            >
              <div className="aspect-[4/5] rounded-xl overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-700 bg-white/5">
                <img src="/libby.png" alt="Libby" className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div>
                <h4 className="font-pragmatica uppercase text-sand tracking-wide text-base md:text-lg font-bold">Libby</h4>
                <p className="font-serif italic text-sm md:text-base text-sand/50 mt-0.5">Operations</p>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col gap-3 md:gap-4 pt-4 md:pt-8">
            {/* Mitch */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex flex-col gap-3 group"
            >
              <div className="aspect-[4/5] rounded-xl overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-700 bg-white/5">
                <img src="/mitch.png" alt="Mitch" className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div>
                <h4 className="font-pragmatica uppercase text-sand tracking-wide text-base md:text-lg font-bold">Mitch</h4>
                <p className="font-serif italic text-sm md:text-base text-sand/50 mt-0.5">Execution</p>
              </div>
            </motion.div>

            {/* Cade */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="flex flex-col gap-3 group"
            >
              <div className="aspect-[4/5] rounded-xl overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-700 bg-white/5">
                <img src="/cade.png" alt="Cade" className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div>
                <h4 className="font-pragmatica uppercase text-sand tracking-wide text-base md:text-lg font-bold">Cade</h4>
                <p className="font-serif italic text-sm md:text-base text-sand/50 mt-0.5">Creative</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  </SlideWrapper>
);

const SlideVideo = () => (
  <SlideMediaFrame>
    <iframe
      className="absolute inset-0 w-full h-full pointer-events-auto"
      src="https://www.youtube.com/embed/VZw2cQ_Cjyc?rel=0&modestbranding=1&controls=1"
      title="YouTube video player"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    />
  </SlideMediaFrame>
);

const Slide24 = () => (
  <div className="absolute inset-0 w-full h-full bg-black z-40 flex items-center justify-center">
    <img 
      src="/slide24.png" 
      alt="Full screen slide" 
      className="w-full h-full object-contain"
    />
  </div>
);

const SlideAlternative = () => (
  <div className="absolute inset-0 w-full h-full bg-black z-40 flex items-center justify-center">
    <img 
      src="/slide25.png" 
      alt="The Alternative Brand" 
      className="w-full h-full object-contain"
    />
  </div>
);

const SlideBrandIntro = () => (
  <SlideWrapper className="items-center text-center justify-center">
    <SectionTitle>The Alternative</SectionTitle>
    <Headline className="max-w-4xl mx-auto flex flex-col gap-2 items-center">
      <span className="font-pragmatica tracking-[-0.06em] text-5xl md:text-7xl text-center uppercase">A Brand for</span>
      <span className="font-serif italic text-4xl md:text-6xl text-sand/60">the reps.</span>
    </Headline>
    <BodyText className="text-center mx-auto mt-12 max-w-xl">
      "Against the expected." A rep-facing brand to build culture, belonging, and retention.
    </BodyText>
  </SlideWrapper>
);

const SlideLiveVideo = () => (
  <SlideMediaFrame>
    <iframe
      className="absolute inset-0 w-full h-full pointer-events-auto"
      src="https://www.youtube.com/embed/t_TlWvv1Hok?rel=0&modestbranding=1&controls=1"
      title="YouTube live video"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    />
  </SlideMediaFrame>
);

const SlideWebpage = () => (
  <SlideMediaFrame>
    <iframe
      className="absolute inset-0 w-full h-full pointer-events-auto bg-white"
      src="https://toggle-circus-08620379.figma.site/landing-page-device-frame"
      title="Webpage preview"
      frameBorder="0"
      allowFullScreen
    />
  </SlideMediaFrame>
);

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


const SlideDriveImage = () => (
  <div className="absolute inset-0 w-full h-full bg-black z-40 flex items-center justify-center">
    <img 
      src="/slide32.png" 
      alt="Full screen slide" 
      className="w-full h-full object-contain"
    />
  </div>
);

const SlideDriveVideo = () => (
  <div className="absolute inset-0 w-full h-full bg-black z-50">
    <iframe
      className="absolute inset-0 w-full h-full pointer-events-auto"
      src="https://www.youtube.com/embed/HkhaJv2qJgk?rel=0&modestbranding=1&controls=1"
      title="YouTube Video"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    />
  </div>
);

const SlideMeetTheTeamIntro = () => (
  <SlideWrapper className="items-center text-center justify-center">
    <SectionTitle>The People</SectionTitle>
    <Headline className="max-w-4xl mx-auto flex flex-col gap-2 items-center">
      <span className="font-pragmatica tracking-[-0.06em] text-4xl md:text-6xl text-center uppercase">Meet the team</span>
      <span className="font-serif italic text-3xl md:text-5xl text-sand/60">behind the vision.</span>
    </Headline>
    <BodyText className="text-center mx-auto mt-12 max-w-xl">
      You believe that talent is your biggest advantage. Your team brings together expertise in performance, execution, operations, and creative.
    </BodyText>
  </SlideWrapper>
);

const SlidePerformanceDetails = () => {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [currentCompIndex, setCurrentCompIndex] = useState(0);
  const [currentGamificationIndex, setCurrentGamificationIndex] = useState(0);
  
  const compImages = [
    "/comp1.png",
    "/comp2.png",
    "/comp3.png",
    "/comp4.png",
    "/comp5.png",
    "/comp6.png",
    "/comp7.png"
  ];

  const gamificationImages = [
    "/gamification-1.png",
    "/gamification-2.png",
    "/gamification-3.png",
    "/gamification-4.png",
    "/gamification-5.png"
  ];

  return (
    <SlideWrapper>
      <SectionTitle>Performance</SectionTitle>
      <Headline className="mb-12 flex flex-col gap-2">
        <span className="font-pragmatica tracking-[-0.06em] text-5xl md:text-7xl uppercase">Fueling</span>
        <span className="font-serif italic text-4xl md:text-6xl text-sand/60">Execution.</span>
      </Headline>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div 
          className="border-t border-sand/20 pt-6 cursor-pointer group"
          onClick={() => setActiveModal('gamification')}
        >
          <div className="text-sand/30 font-pragmatica text-xs mb-2 transition-colors group-hover:text-sand/80">01 / VIEW</div>
          <h4 className="font-sans text-xl mb-3 text-sand font-medium group-hover:text-white transition-colors">Recognition & Gamification</h4>
          <p className="font-sans text-sm text-sand/50 font-light leading-relaxed group-hover:text-sand/90 transition-colors">
            You turn daily activities into measurable achievements. By gamifying the workflow, you build momentum and reward consistent effort.
          </p>
        </div>
        <div 
          className="border-t border-sand/20 pt-6 cursor-pointer group"
          onClick={() => setActiveModal('competitions')}
        >
          <div className="text-sand/30 font-pragmatica text-xs mb-2 transition-colors group-hover:text-sand/80">02 / VIEW</div>
          <h4 className="font-sans text-xl mb-3 text-sand font-medium group-hover:text-white transition-colors">Competitions & Incentives</h4>
          <p className="font-sans text-sm text-sand/50 font-light leading-relaxed group-hover:text-sand/90 transition-colors">
            Healthy competition drives results. You will design dynamic competitions and transparent incentives that motivate your team to push boundaries.
          </p>
        </div>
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
              className={`relative ${activeModal === 'competitions' || activeModal === 'gamification' ? 'w-[95vw] h-[90vh] flex flex-col' : 'aspect-video w-[80vw] max-w-5xl'} bg-[#141109] rounded-xl overflow-hidden shadow-2xl border border-white/10 pointer-events-auto`}
              onClick={(e) => e.stopPropagation()}
            >
              {activeModal === 'gamification' && (
                <div className="w-full h-full relative bg-[#141109] p-8 md:p-12 flex flex-col items-center justify-center">
                  <h3 className="font-pragmatica text-4xl md:text-5xl text-sand mb-4 uppercase tracking-tight text-center shrink-0">Recognition & Gamification</h3>
                  <p className="text-sand/60 text-base md:text-lg font-sans leading-relaxed text-center max-w-3xl mb-8 shrink-0">
                    You turn daily activities into measurable achievements. By gamifying the workflow, you build momentum and reward consistent effort. This transforms mundane tasks into engaging milestones that elevate overall team engagement.
                  </p>
                  
                  <div className="relative flex-1 w-full flex items-center justify-center min-h-0">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentGamificationIndex(prev => (prev - 1 + gamificationImages.length) % gamificationImages.length);
                      }} 
                      className="absolute left-0 md:left-4 z-10 p-3 md:p-4 bg-black/50 rounded-full text-sand hover:bg-black/80 transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
                    </button>
                    
                    <div key={currentGamificationIndex} className="w-full max-w-sm h-full overflow-y-auto rounded-lg border border-white/10 bg-black/20 mx-auto">
                      <img 
                        src={gamificationImages[currentGamificationIndex]} 
                        alt={`Gamification ${currentGamificationIndex + 1}`} 
                        className="w-full h-auto object-top"
                      />
                    </div>
                    
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentGamificationIndex(prev => (prev + 1) % gamificationImages.length);
                      }} 
                      className="absolute right-0 md:right-4 z-10 p-3 md:p-4 bg-black/50 rounded-full text-sand hover:bg-black/80 transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
                    </button>
                  </div>
                  
                  <div className="flex gap-3 mt-6 shrink-0">
                    {gamificationImages.map((_, idx) => (
                      <button 
                        key={idx} 
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentGamificationIndex(idx);
                        }}
                        className={`w-2.5 h-2.5 rounded-full transition-colors ${idx === currentGamificationIndex ? 'bg-sand' : 'bg-sand/20'}`}
                      />
                    ))}
                  </div>
                </div>
              )}
              {activeModal === 'competitions' && (
                <div className="w-full h-full relative bg-[#141109] p-8 md:p-12 flex flex-col items-center justify-center">
                  <h3 className="font-pragmatica text-4xl md:text-5xl text-sand mb-8 uppercase tracking-tight text-center shrink-0">Competitions & Incentives</h3>
                  
                  <div className="relative flex-1 w-full flex items-center justify-center min-h-0">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentCompIndex(prev => (prev - 1 + compImages.length) % compImages.length);
                      }} 
                      className="absolute left-0 md:left-4 z-10 p-3 md:p-4 bg-black/50 rounded-full text-sand hover:bg-black/80 transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
                    </button>
                    
                    <img 
                      src={compImages[currentCompIndex]} 
                      alt={`Competition ${currentCompIndex + 1}`} 
                      className="max-w-full max-h-full object-contain"
                    />
                    
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentCompIndex(prev => (prev + 1) % compImages.length);
                      }} 
                      className="absolute right-0 md:right-4 z-10 p-3 md:p-4 bg-black/50 rounded-full text-sand hover:bg-black/80 transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
                    </button>
                  </div>
                  
                  <div className="flex gap-3 mt-6 shrink-0">
                    {compImages.map((_, idx) => (
                      <button 
                        key={idx} 
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentCompIndex(idx);
                        }}
                        className={`w-2.5 h-2.5 rounded-full transition-colors ${idx === currentCompIndex ? 'bg-sand' : 'bg-sand/20'}`}
                      />
                    ))}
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

const SlideRecruitingDetails = () => (
  <SlideWrapper className="items-center text-center justify-center">
    <SectionTitle>Recruiting</SectionTitle>
    <Headline className="max-w-4xl mx-auto flex flex-col gap-2 items-center">
      <span className="font-pragmatica tracking-[-0.06em] text-4xl md:text-6xl text-center uppercase">Attracting the best</span>
      <span className="font-serif italic text-3xl md:text-5xl text-sand/60">talent.</span>
    </Headline>
    <BodyText className="text-center mx-auto mt-12 max-w-xl">
      Your internal culture is designed as your most important product—one that values extreme ownership, creative freedom, and getting things done.
    </BodyText>
  </SlideWrapper>
);

const SlideBrandDetails = () => (
  <SlideWrapper className="items-center text-center justify-center">
    <SectionTitle>Brand</SectionTitle>
    <Headline className="max-w-4xl mx-auto flex flex-col gap-2 items-center">
      <span className="font-pragmatica tracking-[-0.06em] text-4xl md:text-6xl text-center uppercase">Removing the noise</span>
      <span className="font-serif italic text-3xl md:text-5xl text-sand/60">creating cultural gravity.</span>
    </Headline>
    <BodyText className="text-center mx-auto mt-12 max-w-xl">
      Muted colors, disciplined text, and cinematic stories create space, letting your product and community become the main focus.
    </BodyText>
  </SlideWrapper>
);

// --- Slide Data ---

const frictionImage = "/bg1.png";
const problemImage = "/bg3.png";
const techImage = "/bg4.png";
const techOverhaulImage = "/bg5.png";

const playbookImage = "/bg6.png";

export const slides = [
  { component: Slide1, image: "/bg2.png" },
  { component: Slide2, image: frictionImage, groupKey: "friction" },
  { component: Slide8, image: problemImage, groupKey: "problem" },
  { component: Slide8Tech, image: problemImage, groupKey: "problem" },
  { component: Slide8Scale, image: problemImage, groupKey: "problem" },
  { component: Slide8Rep, image: problemImage, groupKey: "problem" },
  { component: Slide8Acq, image: problemImage, groupKey: "problem" },
  { component: Slide8Comm, image: problemImage, groupKey: "problem" },
  { component: SlideMeetTheTeamIntro, image: "/bg6.png" },
  { component: SlideTeam, image: "/bg7.png" },
  { component: SlideTechCover, image: techImage },
  { component: SlideTechOverhaul, image: techOverhaulImage },
  { component: SlidePlaybookGrid, image: playbookImage },
  { component: SlidePerformanceDetails, image: "/bg7.png" },
  { component: SlideRecruitingDetails, image: playbookImage },
  { component: SlideWebpage, image: "none", fullScreen: true },
  { component: SlideEvents, image: "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZGFyayUyMHNsYXRlJTIwdGV4dHVyZXxlbnwxfHx8fDE3NzkwMzQxOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080", hideGrain: true, fullScreen: true },
  { component: SlideTraining, image: "https://images.unsplash.com/photo-1565626424178-c699f6601afd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBtaW5pbWFsJTIwYnJ1dGFsaXN0JTIwY29uY3JldGUlMjBkYXJrfGVufDF8fHx8MTc3OTAzNDYwNXww&ixlib=rb-4.1.0&q=80&w=1080" },
  { component: SlideBrandDetails, image: "/bg4.png" },
  { component: SlideVideo, image: "none", fullScreen: true },
  { component: Slide24, image: "none", fullScreen: true },
  { component: SlideBrandIntro, image: "/bg4.png" },
  { component: SlideAlternative, image: "none", fullScreen: true },
  { component: Slide11, image: "/bg5.png" },
  { component: SlideLiveVideo, image: "none", fullScreen: true },
  { component: SlideDriveImage, image: "none", fullScreen: true },
  { component: SlideDriveVideo, image: "none", fullScreen: true },
  { component: SlideProvenValue, image: "/bg7.png" },
  { component: SlideConservativeScale, image: "/bg7.png" },
  { component: SlideDeliverables, image: "/bg7.png" },
  { component: Slide10, image: "https://images.unsplash.com/photo-1635776062360-af423602aff3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGxpZ2h0JTIwc2hhZG93JTIwZ3JhZGllbnQlMjBncmFpbnxlbnwxfHx8fDE3NzkwMjYzNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" }
];
