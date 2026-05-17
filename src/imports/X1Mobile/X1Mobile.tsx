import svgPaths from "./svg-lhfm142vsg";

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Concrette_TRIAL:XL_Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#f8f0e2] text-[160px] tracking-[-0.4px] uppercase whitespace-nowrap" style={{ fontVariationSettings: "'CNTR' 60" }}>
        <p className="leading-none">X</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div className="flex-[1_0_0] font-['Roobert:Light',sans-serif] leading-[0] min-w-px not-italic relative text-[#cdc6b8] text-[28px] text-center tracking-[-0.56px]">
        <p className="leading-[1.1] mb-0">“Playbook” [ VITL DSGN: VCP_X ]</p>
        <p className="leading-[1.1]">This playbook contains proprietary information and may not be shared or reproduced without permission. © 2025 VITL Power. All rights reserved.</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-between min-h-px relative rounded-[24px] w-full" data-name="Container">
      <div className="h-[48px] relative shrink-0 w-[148.5px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 148.5 48">
          <g id="Vector">
            <path d={svgPaths.p11cce280} fill="#CDC6B8" />
            <path d={svgPaths.p28a11400} fill="#CDC6B8" />
            <path d={svgPaths.p2a91cd00} fill="#CDC6B8" />
            <path d={svgPaths.p1d4a7b80} fill="#CDC6B8" />
            <path d={svgPaths.p67b4980} fill="#CDC6B8" />
            <path d={svgPaths.p2d8acf00} fill="#CDC6B8" />
            <path d={svgPaths.p26fc7100} fill="#CDC6B8" />
          </g>
        </svg>
      </div>
      <Container1 />
      <Container2 />
    </div>
  );
}

export default function X1Mobile() {
  return (
    <div className="bg-[#141109] content-stretch flex flex-col items-center justify-center p-[48px] relative w-[1080px] h-[1920px]" data-name="X-1 Mobile">
      <Container />
    </div>
  );
}