const imgIPhone15Pro = "https://via.placeholder.com/150";
const imgIPhone15Pro1 = "https://via.placeholder.com/150";
const imgScreenInsertDesignsHere = "https://via.placeholder.com/150";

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