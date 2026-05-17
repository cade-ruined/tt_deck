import svgPaths from "./svg-0kkqjd6bkg";

function Frame() {
  return (
    <div className="content-stretch flex flex-col h-[960px] items-center justify-end relative shrink-0 w-[2306px]">
      <div className="flex flex-col font-['Concrette_TRIAL:XL_Medium',sans-serif] font-medium h-[220.966px] justify-center leading-[0] relative shrink-0 text-[#f8f0e2] text-[120px] text-center tracking-[-0.3px] uppercase w-full whitespace-pre-wrap" style={{ fontVariationSettings: "'CNTR' 60" }}>
        <p className="leading-[1.1] mb-0">{`positions `}</p>
        <p className="leading-[1.1] mb-0">{`&`}</p>
        <p className="leading-[1.1]">Promotions</p>
      </div>
    </div>
  );
}

export default function PP() {
  return (
    <div className="bg-[#141109] content-stretch flex flex-col items-center justify-between p-[48px] relative w-[1080px] h-[1920px] shrink-0" data-name="P&P">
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