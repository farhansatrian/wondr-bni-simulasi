import React from 'react';

interface PhoneFrameProps {
  children: React.ReactNode;
  darkStatus?: boolean;
  statusBarBg?: string;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  darkStatus = false,
  statusBarBg = 'transparent',
}) => {
  return (
    <div className="relative mx-auto select-none" style={{ width: 356, height: 734 }}>
      {/* Hardware side buttons */}
      <div className="absolute -left-[3px] top-[122px] w-[3px] h-7 rounded-l-sm bg-[#3A3D42]" />
      <div className="absolute -left-[3px] top-[168px] w-[3px] h-12 rounded-l-sm bg-[#3A3D42]" />
      <div className="absolute -left-[3px] top-[228px] w-[3px] h-12 rounded-l-sm bg-[#3A3D42]" />
      <div className="absolute -right-[3px] top-[185px] w-[3px] h-16 rounded-r-sm bg-[#3A3D42]" />

      {/* Outer Titanium Frame */}
      <div className="relative w-full h-full rounded-[50px] bg-gradient-to-b from-[#2A2D32] via-[#17191C] to-[#26292E] p-[11px] shadow-[0_28px_70px_-15px_rgba(15,23,42,0.42),0_0_0_1px_rgba(255,255,255,0.16)_inset]">
        {/* Inner Screen */}
        <div
          className={`relative w-full h-full rounded-[40px] overflow-hidden flex flex-col ${
            darkStatus ? 'bg-[#1D1E20]' : 'bg-white'
          }`}
        >
          {/* iOS Status Bar + Dynamic Island */}
          <div
            className={`relative z-30 flex items-center justify-between px-6 pt-3 pb-2 shrink-0 ${
              darkStatus ? 'text-white' : 'text-[#14191A]'
            }`}
            style={{ backgroundColor: statusBarBg }}
          >
            <span className="text-[13px] font-bold tracking-tight w-12">9:41</span>

            {/* Dynamic Island */}
            <div className="w-[96px] h-[25px] bg-[#0B0C0E] rounded-full flex items-center justify-end pr-2.5 shadow-inner">
              <div className="w-2.5 h-2.5 rounded-full bg-[#1C2333] ring-1 ring-[#2B3752]" />
            </div>

            {/* Signal, WiFi, Battery */}
            <div className="flex items-center gap-1.5 w-14 justify-end">
              {/* Signal */}
              <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor">
                <rect x="0" y="7" width="2.5" height="4" rx="0.7" />
                <rect x="4" y="5" width="2.5" height="6" rx="0.7" />
                <rect x="8" y="2.5" width="2.5" height="8.5" rx="0.7" />
                <rect x="12" y="0" width="2.5" height="11" rx="0.7" />
              </svg>
              {/* WiFi */}
              <svg width="14" height="11" viewBox="0 0 16 12" fill="currentColor">
                <path d="M8 9.2a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Zm-3.3-2.4a4.9 4.9 0 0 1 6.6 0 .8.8 0 0 1-1.1 1.1 3.3 3.3 0 0 0-4.4 0 .8.8 0 0 1-1.1-1.1Zm-2.8-2.8a8.8 8.8 0 0 1 12.2 0 .8.8 0 0 1-1.1 1.1 7.2 7.2 0 0 0-10 0 .8.8 0 0 1-1.1-1.1Z" />
              </svg>
              {/* Battery */}
              <div className="flex items-center gap-[1.5px]">
                <div
                  className={`w-[21px] h-[11px] rounded-[3.5px] border p-[1.5px] flex items-center ${
                    darkStatus ? 'border-white/70' : 'border-[#14191A]/80'
                  }`}
                >
                  <div className="w-full h-full rounded-[1.5px] bg-current" />
                </div>
                <div className="w-[1.5px] h-[4px] rounded-r-sm bg-current opacity-60" />
              </div>
            </div>
          </div>

          {/* App Viewport Content */}
          <div className="relative flex-1 flex flex-col overflow-hidden">{children}</div>

          {/* iOS Home Indicator */}
          <div
            className={`shrink-0 flex justify-center pb-2 pt-1.5 z-30 ${
              darkStatus ? 'bg-[#1D1E20]' : 'bg-transparent'
            }`}
          >
            <div
              className={`w-[118px] h-[4.5px] rounded-full ${
                darkStatus ? 'bg-white/60' : 'bg-[#14191A]/85'
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
