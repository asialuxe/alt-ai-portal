function Frame() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-row gap-2 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Frame"
    >
      <div className="relative shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="adjustLetterSpacing block leading-[22px] text-nowrap whitespace-pre">􀊫</p>
      </div>
      <div className="relative shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="adjustLetterSpacing block leading-[22px] text-nowrap whitespace-pre">Search</p>
      </div>
    </div>
  );
}

export default function SidebarSearchField() {
  return (
    <div className="bg-[rgba(120,120,128,0.16)] relative rounded-[100px] size-full" data-name="Sidebar Search Field">
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row font-['SF_Pro:Regular',_sans-serif] font-normal items-center justify-start leading-[0] p-[11px] relative size-full text-[#999999] text-[17px] text-left text-nowrap tracking-[-0.08px]">
          <Frame />
          <div className="relative shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>
            <p className="adjustLetterSpacing block leading-[22px] text-nowrap whitespace-pre">􀊱</p>
          </div>
        </div>
      </div>
    </div>
  );
}