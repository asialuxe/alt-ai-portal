import svgPaths from "./svg-lgkygmdwfa";
import imgWallpaper from "figma:asset/37e814e0e37fff7e40c488ab7c248738f856e2c3.png";
import imgCustomIconDefault1 from "figma:asset/c28292a6212093c5252f3571cf76c54ff4ea8521.png";
import imgIPadPro11 from "figma:asset/40b2e9503b6e7afee71706625b044d33d5b2524a.png";

function Wallpaper() {
  return (
    <div
      className="absolute bg-center bg-cover bg-no-repeat inset-0"
      data-name="Wallpaper"
      style={{ backgroundImage: `url('${imgWallpaper}')` }}
    />
  );
}

function HomeIndicator() {
  return (
    <div
      className="absolute bottom-[0.5px] h-[19.5px] left-1/2 translate-x-[-50%] w-[1210px]"
      data-name="Home Indicator"
    >
      <div
        className="absolute bottom-[7px] flex h-[5.5px] items-center justify-center translate-x-[-50%] w-[315px]"
        style={{ left: "calc(50% + 0.5px)" }}
      >
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div
            className="bg-[#ffffff] h-[5.5px] rounded-[100px] w-[315px]"
            data-name="Home Indicator"
          />
        </div>
      </div>
    </div>
  );
}

function Overlay() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0.25)] h-[834px] left-0 top-0 w-[1210px]"
      data-name="Overlay"
    />
  );
}

function Bg() {
  return (
    <div
      className="absolute bg-[rgba(255,255,255,0.25)] inset-0 rounded-3xl"
      data-name="BG"
    />
  );
}

function Icon() {
  return (
    <div
      className="overflow-clip relative shrink-0 size-[38.333px]"
      data-name="Icon"
    >
      <div
        className="absolute aspect-[256/256] bg-center bg-cover bg-no-repeat bottom-0 top-0 translate-x-[-50%]"
        data-name="Custom-Icon-Default 1"
        style={{
          left: "calc(50% - 0.167px)",
          backgroundImage: `url('${imgCustomIconDefault1}')`,
        }}
      />
    </div>
  );
}

function Time() {
  return (
    <div
      className="box-border content-stretch css-83vyy7 flex flex-row gap-2.5 items-center justify-center p-0 relative self-stretch shrink-0"
      data-name="Time"
    >
      <div
        className="font-['SF_Pro:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#4d4d4d] text-[15px] text-nowrap text-right"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[17px] whitespace-pre">9:41 AM</p>
      </div>
    </div>
  );
}

function TitleAndTime() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-4 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Title and Time"
    >
      <div
        className="basis-0 font-['SF_Pro:Semibold',_sans-serif] font-[590] grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#ffffff] text-[15px] text-left tracking-[-0.23px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[17px]">Title</p>
      </div>
      <Time />
    </div>
  );
}

function TitleTimeAndDescription() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Title, Time and Description"
    >
      <TitleAndTime />
      <div
        className="font-['SF_Pro:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#ffffff] text-[15px] text-left tracking-[-0.23px] w-full"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[18px]">Description</p>
      </div>
    </div>
  );
}

function NotificationCollapsed() {
  return (
    <div
      className="h-16 relative rounded-3xl shrink-0 w-full"
      data-name="Notification - Collapsed"
    >
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2.5 h-16 items-center justify-center pl-3.5 pr-[17px] py-[13px] relative w-full">
          <Bg />
          <Icon />
          <TitleTimeAndDescription />
        </div>
      </div>
    </div>
  );
}

function Bg2() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.25)] h-16 relative rounded-3xl shrink-0 w-full"
      data-name="BG"
    >
      <div className="relative size-full">
        <div className="h-16 w-full" />
      </div>
    </div>
  );
}

function Banner() {
  return (
    <div
      className="absolute bottom-[0.33px] box-border content-stretch flex flex-col gap-2.5 h-2 items-center justify-end left-0 opacity-80 overflow-clip px-5 py-0 right-0 rounded-3xl"
      data-name="Banner"
    >
      <Bg2 />
    </div>
  );
}

function Bg3() {
  return (
    <div
      className="absolute bg-[rgba(255,255,255,0.25)] bottom-[8.33px] left-0 right-0 rounded-3xl top-0"
      data-name="BG"
    />
  );
}

function Icon2() {
  return (
    <div
      className="overflow-clip relative shrink-0 size-[38.333px]"
      data-name="Icon"
    >
      <div
        className="absolute aspect-[256/256] bg-center bg-cover bg-no-repeat bottom-0 top-0 translate-x-[-50%]"
        data-name="Custom-Icon-Default 1"
        style={{
          left: "calc(50% - 0.167px)",
          backgroundImage: `url('${imgCustomIconDefault1}')`,
        }}
      />
    </div>
  );
}

function Time2() {
  return (
    <div
      className="box-border content-stretch css-83vyy7 flex flex-row gap-2.5 items-center justify-center p-0 relative self-stretch shrink-0"
      data-name="Time"
    >
      <div
        className="font-['SF_Pro:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#4d4d4d] text-[15px] text-nowrap text-right"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[17px] whitespace-pre">9:41 AM</p>
      </div>
    </div>
  );
}

function TitleAndTime2() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-4 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Title and Time"
    >
      <div
        className="basis-0 font-['SF_Pro:Semibold',_sans-serif] font-[590] grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#ffffff] text-[15px] text-left tracking-[-0.23px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[17px]">Title</p>
      </div>
      <Time2 />
    </div>
  );
}

function TitleTimeAndDescription2() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Title, Time and Description"
    >
      <TitleAndTime2 />
      <div
        className="font-['SF_Pro:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#ffffff] text-[15px] text-left tracking-[-0.23px] w-full"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[18px]">Description</p>
      </div>
    </div>
  );
}

function NotificationCollapsed2() {
  return (
    <div
      className="relative rounded-3xl shrink-0 w-full"
      data-name="Notification - Collapsed"
    >
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center pb-[21px] pl-3.5 pr-[17px] pt-[13px] relative w-full">
          <Banner />
          <Bg3 />
          <Icon2 />
          <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
            <TitleTimeAndDescription2 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bg4() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.25)] h-16 relative rounded-3xl shrink-0 w-full"
      data-name="BG"
    >
      <div className="relative size-full">
        <div className="h-16 w-full" />
      </div>
    </div>
  );
}

function Banner1() {
  return (
    <div
      className="absolute bottom-[0.33px] box-border content-stretch flex flex-col gap-2.5 h-2 items-center justify-end left-0 opacity-60 overflow-clip px-10 py-0 right-0 rounded-3xl"
      data-name="Banner"
    >
      <Bg4 />
    </div>
  );
}

function Bg5() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.25)] h-16 relative rounded-3xl shrink-0 w-full"
      data-name="BG"
    >
      <div className="relative size-full">
        <div className="h-16 w-full" />
      </div>
    </div>
  );
}

function Banner2() {
  return (
    <div
      className="absolute bottom-[8.33px] box-border content-stretch flex flex-col gap-2.5 h-2 items-center justify-end left-0 opacity-80 overflow-clip px-5 py-0 right-0 rounded-3xl"
      data-name="Banner"
    >
      <Bg5 />
    </div>
  );
}

function Bg6() {
  return (
    <div
      className="absolute bg-[rgba(255,255,255,0.25)] bottom-[14.33px] left-0 right-0 rounded-3xl top-0"
      data-name="BG"
    />
  );
}

function Icon3() {
  return (
    <div
      className="overflow-clip relative shrink-0 size-[38.333px]"
      data-name="Icon"
    >
      <div
        className="absolute aspect-[256/256] bg-center bg-cover bg-no-repeat bottom-0 top-0 translate-x-[-50%]"
        data-name="Custom-Icon-Default 1"
        style={{
          left: "calc(50% - 0.167px)",
          backgroundImage: `url('${imgCustomIconDefault1}')`,
        }}
      />
    </div>
  );
}

function Time3() {
  return (
    <div
      className="box-border content-stretch css-83vyy7 flex flex-row gap-2.5 items-center justify-center p-0 relative shrink-0"
      data-name="Time"
    >
      <div
        className="font-['SF_Pro:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#4d4d4d] text-[15px] text-nowrap text-right"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[17px] whitespace-pre">9:41 AM</p>
      </div>
    </div>
  );
}

function TitleAndTime3() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-4 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Title and Time"
    >
      <div
        className="basis-0 font-['SF_Pro:Semibold',_sans-serif] font-[590] grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#ffffff] text-[15px] text-left tracking-[-0.23px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[17px]">Title</p>
      </div>
      <Time3 />
    </div>
  );
}

function TitleTimeAndDescription3() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Title, Time and Description"
    >
      <TitleAndTime3 />
      <div
        className="font-['SF_Pro:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#ffffff] text-[15px] text-left tracking-[-0.23px] w-full"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[18px]">Description</p>
      </div>
    </div>
  );
}

function NotificationCollapsed3() {
  return (
    <div
      className="relative rounded-3xl shrink-0 w-full"
      data-name="Notification - Collapsed"
    >
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center pb-[27px] pl-3.5 pr-[17px] pt-[13px] relative w-full">
          <Banner1 />
          <Banner2 />
          <Bg6 />
          <Icon3 />
          <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
            <TitleTimeAndDescription3 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Notifications() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-col gap-5 items-start justify-start left-1/2 p-[20px] rounded-[5px] top-[239px] translate-x-[-50%] w-[594px]"
      data-name="Notifications"
    >
      <div
        className="absolute bg-[rgba(0,0,0,0.2)] blur-[50px] bottom-[-17.33px] filter left-0 right-0 top-[-10px]"
        data-name="Shadow"
      />
      {[...Array(2).keys()].map((_, i) => (
        <NotificationCollapsed key={i} />
      ))}
      <NotificationCollapsed2 />
      <NotificationCollapsed3 />
    </div>
  );
}

function Left() {
  return (
    <div
      className="box-border content-stretch flex flex-row font-['SF_Pro:Medium',_sans-serif] font-[510] gap-2 items-center justify-start leading-[0] px-0 py-0.5 relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap"
      data-name="Left"
    >
      <div
        className="relative shrink-0"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          9:41
        </p>
      </div>
      <div
        className="relative shrink-0"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Tue Apr 1
        </p>
      </div>
    </div>
  );
}

function BatteryIcon() {
  return (
    <div className="h-3 relative shrink-0 w-[26.5px]" data-name="Battery Icon">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 27 12"
      >
        <g id="Battery Icon">
          <g id="Combined Shape" opacity="0.4">
            <mask fill="white" id="path-1-inside-1_127_960">
              <path d={svgPaths.p303e8640} />
            </mask>
            <path
              d={svgPaths.pd02900}
              fill="var(--stroke-0, white)"
              mask="url(#path-1-inside-1_127_960)"
            />
          </g>
          <rect
            fill="var(--fill-0, white)"
            height="8"
            id="Capacity"
            rx="1.5"
            width="20"
            x="2"
            y="2"
          />
        </g>
      </svg>
    </div>
  );
}

function Right() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start px-0 py-[5px] relative shrink-0"
      data-name="Right"
    >
      <div
        className="h-2.5 relative shrink-0 w-[16.5px]"
        data-name="Combined Shape"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          role="presentation"
          viewBox="0 0 17 10"
        >
          <g id="Combined Shape">
            <path d={svgPaths.p1ced3f00} fill="var(--fill-0, white)" />
            <path d={svgPaths.p44cab80} fill="var(--fill-0, white)" />
            <path d={svgPaths.p3e431e00} fill="var(--fill-0, white)" />
            <path d={svgPaths.p3a664300} fill="var(--fill-0, white)" />
          </g>
        </svg>
      </div>
      <div
        className="h-[10px] relative shrink-0 w-[14.053px]"
        data-name="Combined Shape"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          role="presentation"
          viewBox="0 0 15 10"
        >
          <g id="Combined Shape">
            <path d={svgPaths.p263a2c00} fill="var(--fill-0, white)" />
            <path d={svgPaths.p412b251} fill="var(--fill-0, white)" />
            <path d={svgPaths.p31425800} fill="var(--fill-0, white)" />
          </g>
        </svg>
      </div>
      <div
        className="font-['SF_Pro:Medium',_sans-serif] font-[510] leading-[0] relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[14px] whitespace-pre">100%</p>
      </div>
      <BatteryIcon />
    </div>
  );
}

function StatusBar() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-between left-0 overflow-clip px-[26px] py-1 right-0 top-0"
      data-name="Status Bar"
    >
      <Left />
      <Right />
    </div>
  );
}

function Bezel() {
  return (
    <div
      className="absolute h-[834px] left-0 top-0 w-[1210px]"
      data-name="Bezel"
    >
      <div
        className="absolute bg-center bg-cover bg-no-repeat h-[940px] left-[-55px] top-[-53px] w-[1320px]"
        data-name="iPad Pro 11'"
        style={{ backgroundImage: `url('${imgIPadPro11}')` }}
      />
    </div>
  );
}

export default function Notifications1() {
  return (
    <div className="relative size-full" data-name="Notifications">
      <Wallpaper />
      <div
        className="absolute font-['SF_Pro:Medium',_sans-serif] font-[510] leading-[0] text-[#ffffff] text-[22px] text-left top-[93px] w-[215px]"
        style={{
          left: "calc(50% - 107px)",
          fontVariationSettings: "'wdth' 100",
        }}
      >
        <p className="block leading-[normal]">Monday, June 6</p>
      </div>
      <div
        className="absolute h-[72.898px] top-[132px] translate-x-[-50%] w-[171.21px]"
        data-name="Time"
        style={{ left: "calc(50% - 0.395px)" }}
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 172 73"
        >
          <path d={svgPaths.pcb2ff80} fill="var(--fill-0, white)" id="Time" />
        </svg>
      </div>
      <HomeIndicator />
      <Overlay />
      <Notifications />
      <StatusBar />
      <Bezel />
    </div>
  );
}