function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start leading-[0] not-italic relative shrink-0 text-[#f8f0e2] w-[624px]">
      <div className="flex flex-col font-['Roobert:Bold',sans-serif] h-[35.425px] justify-center relative shrink-0 text-[48px] tracking-[-0.48px] w-[128px]">
        <p className="leading-[1.4]">Travel</p>
      </div>
      <ul className="block font-['Roobert:Regular',sans-serif] list-disc relative shrink-0 text-[32px] whitespace-nowrap">
        <li className="mb-0 ms-[48px]">
          <span className="leading-[1.4]">Pre-Grind Prep Completed</span>
        </li>
        <li className="mb-0 ms-[48px]">
          <span className="leading-[1.4]">All flights confirmed with team</span>
        </li>
        <li className="mb-0 ms-[48px]">
          <span className="leading-[1.4]">Airport transportation assignments</span>
        </li>
        <li className="mb-0 ms-[48px]">
          <span className="leading-[1.4]">Housing/Room Assignments</span>
        </li>
        <li className="mb-0 ms-[48px]">
          <span className="leading-[1.4]">Area Assignments/Backup (3)</span>
        </li>
        <li className="ms-[48px]">
          <span className="leading-[1.4]">Car Group Assignments</span>
        </li>
      </ul>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start leading-[0] not-italic relative shrink-0 text-[#f8f0e2] w-[624px]">
      <div className="flex flex-col font-['Roobert:Bold',sans-serif] h-[37.852px] justify-center relative shrink-0 text-[48px] tracking-[-0.48px] w-[494px]">
        <p className="leading-[1.4]">{`Meetings & Operations`}</p>
      </div>
      <ul className="block font-['Roobert:Regular',sans-serif] list-disc relative shrink-0 text-[32px] w-[594px]">
        <li className="mb-0 ms-[48px]">
          <span className="leading-[1.4]">10 pre-planned correlation meetings</span>
        </li>
        <li className="mb-0 ms-[48px]">
          <span className="leading-[1.4]">3 planned “Rookie Only” meetings</span>
        </li>
        <li className="mb-0 ms-[48px]">
          <span className="leading-[1.4]">Assignments for all meetings</span>
        </li>
        <li className="mb-0 ms-[48px]">
          <span className="leading-[1.4]">VITL Exec/RM Call</span>
        </li>
        <ul className="mb-0">
          <li className="mb-0 ms-[96px]">
            <span className="leading-[1.4]">Region Calls</span>
          </li>
          <li className="ms-[96px]">
            <span className="leading-[1.4]">District Calls</span>
          </li>
        </ul>
        <li className="mb-0 ms-[48px]">
          <span className="leading-[1.4]">1:1’s</span>
        </li>
        <ul className="mb-0">
          <li className="mb-0 ms-[96px]">
            <span className="leading-[1.4]">VP/RM 1:1’s (Every Tuesday)</span>
          </li>
          <li className="mb-0 ms-[96px]">
            <span className="leading-[1.4]">RM/DM 1:1’s (Every Wednesday)</span>
          </li>
          <li className="ms-[96px]">
            <span className="leading-[1.4]">DM/Rep 1:1’s (Every Thursday)</span>
          </li>
        </ul>
        <li className="mb-0 ms-[48px]">
          <span className="leading-[1.4]">Pre Grind Call (Thursday before Grind)</span>
        </li>
        <li className="mb-0 ms-[48px]">
          <span className="leading-[1.4]">Pre-Grind Team Calls (Thursday before Grind)</span>
        </li>
        <li className="ms-[48px]">
          <span className="leading-[1.4]">VITL Live (End of Month)</span>
        </li>
      </ul>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start leading-[0] not-italic relative shrink-0 text-[#f8f0e2] whitespace-nowrap">
      <div className="flex flex-col font-['Roobert:Bold',sans-serif] justify-center relative shrink-0 text-[48px] tracking-[-0.48px]">
        <p className="leading-[1.4]">Culture</p>
      </div>
      <ul className="block font-['Roobert:Regular',sans-serif] list-disc relative shrink-0 text-[32px]">
        <li className="mb-0 ms-[48px]">
          <span className="leading-[1.4]">Train Always</span>
        </li>
        <li className="mb-0 ms-[48px]">
          <span className="leading-[1.4]">Book Clubs</span>
        </li>
        <li className="ms-[48px]">
          <span className="leading-[1.4]">Workouts</span>
        </li>
      </ul>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[624px]">
      <Frame1 />
    </div>
  );
}

export default function X3Mobile() {
  return (
    <div className="bg-[#141109] content-stretch flex flex-col gap-[100px] items-center justify-center p-[48px] relative w-[1080px] h-[1920px] shrink-0 overflow-hidden" data-name="X-3 Mobile">
      <Frame2 />
      <Frame />
      <Frame3 />
    </div>
  );
}