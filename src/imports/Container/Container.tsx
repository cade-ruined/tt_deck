import imgScreenshotMay152X1 from "./ccb7281bfcdafaf0d33b6a1ae07e91f44b67acd6.png";
import imgIPhone15Pro from "./b3c2d0d39ef8d164ef4f6b454cd7ea3eadde1799.png";
import imgIPhone15Pro1 from "./43e7918bdb5051d2c77508d8ffa0fcd5b8185746.png";

function IPhone15Pro() {
  return (
    <div className="relative h-[885.333px] w-[431.333px] drop-shadow-2xl" data-name="iPhone 15 Pro">
      <div className="absolute aspect-[790/1702] left-[4.21%] right-[4.21%] rounded-[56px] top-[14.33px]" data-name="ScreenshotMay15@2x 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[56px] size-full" src={imgScreenshotMay152X1} />
      </div>
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgIPhone15Pro} />
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgIPhone15Pro1} />
      </div>
    </div>
  );
}

export default function Container() {
  return (
    <IPhone15Pro />
  );
}