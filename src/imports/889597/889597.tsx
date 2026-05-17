import imgImageAlbumArt from "./7f12ea1300756f144a0fb5daaf68dbfc01103a46.png";
import imgImageAlbumArt1 from "./eb8ef307ce60e061de79011d56cd5febe1aab3ce.png";
import imgFrame20359 from "./c680b76d0d8e2333565c4f99dd7f713eb51b065c.png";
import imgImageAlbumArt2 from "./bfa1f242bb73cc4c508d59603a2615991d9e3446.png";

function ImageAlbumArt() {
  return (
    <div className="absolute h-[1080px] left-0 top-0 w-[638px]" data-name="Image (Album art)">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgImageAlbumArt} />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute h-full left-[-98.5%] max-w-none top-0 w-[266.84%]" src={imgImageAlbumArt1} />
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="-translate-x-1/2 absolute h-[1115px] left-1/2 top-[-17.5px] w-[696px]">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute h-[100.98%] left-[-71.24%] max-w-none top-[-1.02%] w-[242.48%]" src={imgFrame20359} />
        </div>
      </div>
    </div>
  );
}

function ImageAlbumArt1() {
  return (
    <div className="absolute h-[1080px] left-[1295px] top-0 w-[861px]" data-name="Image (Album art)">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute h-full left-[-74.24%] max-w-none top-0 w-[223.04%]" src={imgImageAlbumArt2} />
        </div>
        <div className="absolute bg-gradient-to-b from-[61.399%] from-[rgba(0,0,0,0)] inset-0 to-[#141109] to-[96.452%]" />
      </div>
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-name="889597">
      <div className="absolute backdrop-blur-[115px] bg-[rgba(255,255,255,0.03)] h-[1080px] left-0 top-0 w-[1920px]" />
      <div className="absolute h-[68px] left-[1045px] top-[657px] w-[250px]" data-name="image 615" />
      <ImageAlbumArt />
      <Frame />
      <ImageAlbumArt1 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Pragmatica:Black',sans-serif] justify-center leading-[0] left-[193.54px] not-italic text-[264px] text-white top-[935.1px] tracking-[-10.56px] uppercase whitespace-nowrap">
        <p className="leading-[72px]">EVENTS</p>
      </div>
    </div>
  );
}