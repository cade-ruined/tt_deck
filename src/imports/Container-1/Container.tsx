import imgIPhone15Pro from "./b3c2d0d39ef8d164ef4f6b454cd7ea3eadde1799.png";
import imgIPhone15Pro1 from "./43e7918bdb5051d2c77508d8ffa0fcd5b8185746.png";
import imgScreenInsertDesignsHere from "./e522084b6be4e38f3b10b39206f32f1ce92a3153.png";

function IPhone15Pro() {
  return (
    <div className="relative h-[885.333px] w-[431.333px] drop-shadow-2xl" data-name="iPhone 15 Pro">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgIPhone15Pro} />
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgIPhone15Pro1} />
      </div>
      <div className="absolute inset-[1.88%_4.48%_1.88%_4.4%] rounded-[56px] overflow-hidden" data-name="Screen **Insert Designs here**">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="852" src={imgScreenInsertDesignsHere} width="393" />
      </div>
    </div>
  );
}

export default function Container() {
  return (
    <IPhone15Pro />
  );
}