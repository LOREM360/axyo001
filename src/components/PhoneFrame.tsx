import { ReactNode } from 'react'

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="h-full w-full flex items-center justify-center p-4 sm:p-6">
      <div className="phone-frame relative" style={{ width: 390, height: 844 }}>
        <div className="absolute inset-0 rounded-[44px] overflow-hidden">
          {children}
        </div>
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-full z-30" />
      </div>
    </div>
  )
}

export function StatusBar() {
  return (
    <div className="h-12 px-7 pt-3 flex items-center justify-between text-white/90 text-[13px] font-semibold relative z-20">
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="6" width="3" height="5" rx="1"/><rect x="4.5" y="4" width="3" height="7" rx="1"/><rect x="9" y="2" width="3" height="9" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg>
        <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor"><path d="M8 2.6c2 0 3.8.7 5.2 2l1.4-1.4A9 9 0 0 0 8 .6 9 9 0 0 0 1.4 3.2l1.4 1.4A7.4 7.4 0 0 1 8 2.6Zm0 3.4c1 0 2 .4 2.8 1.1l1.4-1.4A6 6 0 0 0 8 4a6 6 0 0 0-4.2 1.7L5.2 7.1A4 4 0 0 1 8 6Zm0 3.4c.5 0 1 .2 1.4.6L8 11l-1.4-1.4c.4-.4.9-.6 1.4-.6Z"/></svg>
        <svg width="25" height="11" viewBox="0 0 25 11" fill="none"><rect x="0.5" y="0.5" width="21" height="10" rx="3" stroke="currentColor" opacity=".5"/><rect x="2" y="2" width="18" height="7" rx="1.5" fill="currentColor"/><rect x="22.5" y="3.5" width="1.5" height="4" rx=".75" fill="currentColor" opacity=".5"/></svg>
      </div>
    </div>
  )
}
