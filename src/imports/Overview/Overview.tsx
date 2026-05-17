import svgPaths from "./svg-0u0nb90nu0";

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 text-[#f8f0e2] w-[765.6px]">
      <p className="font-['Concrette_TRIAL:XL_Medium',sans-serif] font-medium h-[158.121px] leading-[1.2] relative shrink-0 text-[72px] tracking-[-0.18px] uppercase w-[403px]" style={{ fontVariationSettings: "'CNTR' 60" }}>
        Overview
      </p>
      <div className="font-['Roobert:Regular',sans-serif] leading-[0] min-w-full not-italic relative shrink-0 text-[0px] w-[min-content]">
        <p className="font-['Roobert:Bold',sans-serif] leading-[1.2] mb-0 text-[48px]">Active Rep:</p>
        <ul>
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="leading-[1.5] text-[32px]">Generated a lead or closed a deal during the current or previous month.</span>
          </li>
        </ul>
      </div>
      <div className="font-['Roobert:Regular',sans-serif] leading-[0] min-w-full not-italic relative shrink-0 text-[0px] w-[min-content]">
        <p className="font-['Roobert:Bold',sans-serif] leading-[1.2] mb-0 text-[48px]">Team:</p>
        <ul>
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="leading-[1.5] text-[32px]">10+ Active Reps</span>
          </li>
        </ul>
      </div>
      <div className="font-['Roobert:Regular',sans-serif] leading-[0] min-w-full not-italic relative shrink-0 text-[0px] w-[min-content]">
        <p className="font-['Roobert:Bold',sans-serif] leading-[1.2] mb-0 text-[48px]">Active Team:</p>
        <ul>
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="leading-[1.5] text-[32px]">1 District Manager, 1 Team Lead (optional), 10 Active Reps, and 20 installs/month</span>
          </li>
        </ul>
      </div>
      <div className="font-['Roobert:Regular',sans-serif] leading-[0] min-w-full not-italic relative shrink-0 text-[0px] w-[min-content]">
        <p className="font-['Roobert:Bold',sans-serif] leading-[1.2] mb-0 text-[48px]">Region:</p>
        <ul>
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="leading-[1.5] text-[32px]">2+ Active Teams</span>
          </li>
        </ul>
      </div>
      <div className="font-['Roobert:Regular',sans-serif] leading-[0] min-w-full not-italic relative shrink-0 text-[0px] w-[min-content]">
        <p className="font-['Roobert:Bold',sans-serif] leading-[1.2] mb-0 text-[48px]">Division:</p>
        <ul>
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="leading-[1.5] text-[32px]">2+ Regions</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default function Overview() {
  return (
    <div className="bg-[#141109] content-stretch flex flex-col gap-[439px] items-center justify-end p-[48px] relative w-[1080px] h-[1920px] shrink-0" data-name="Overview">
      <Frame />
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