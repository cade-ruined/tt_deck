import svgPaths from "./svg-65ev4chpoe";
import imgAdobeStock12651766301 from "./b3fa27c17e0948cdbde9fea7e44b3971d16fa28c.png";

function Frame() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <p className="font-['Roobert:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#f8f0e2] text-[12px] whitespace-nowrap">Path to Progression</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[128px]">
      <div className="absolute h-[491.636px] left-[-416px] shadow-[0px_5.333px_8.267px_0px_rgba(0,0,0,0.4)] top-[-38.36px] w-[880.132px]" data-name="AdobeStock_1265176630 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAdobeStock12651766301} />
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Concrette_TRIAL:XL_Medium',sans-serif] font-medium leading-[1.2] min-w-px relative text-[#f8f0e2] text-[72px] tracking-[-0.18px] uppercase" style={{ fontVariationSettings: "'CNTR' 60" }}>
        Vice president
      </p>
      <Frame1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] h-[1235px] items-center relative shrink-0 w-full">
      <Frame3 />
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className="absolute inset-[-2.2px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 952 2.2">
            <line id="Divider" stroke="var(--stroke-0, #7C766C)" strokeWidth="2.2" x2="952" y1="1.1" y2="1.1" />
          </svg>
        </div>
      </div>
      <p className="font-['Roobert:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#f8f0e2] text-[32px] w-full">As a VP, you lead an entire division made up of multiple teams. You set the standard for your Directors, drive recruiting, and build the overall strength and culture of your division.</p>
    </div>
  );
}

function Container() {
  return (
    <div className="flex-[1_0_0] min-h-px relative rounded-[24px] w-full" data-name="Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-between p-[16px] relative size-full">
          <Frame />
          <Frame2 />
        </div>
      </div>
    </div>
  );
}

export default function Vp() {
  return (
    <div className="bg-[#141109] content-stretch flex flex-col gap-[16px] items-center justify-center p-[48px] relative size-full" data-name="VP">
      <Container />
      <div className="h-[47.441px] relative shrink-0 w-[48px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 47.441">
          <g id="Vector">
            <path d={svgPaths.p64f2f00} fill="#F8F0E2" />
            <path d={svgPaths.p10b39280} fill="#F8F0E2" />
          </g>
        </svg>
      </div>
    </div>
  );
}