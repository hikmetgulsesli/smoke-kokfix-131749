// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Ana Sayfa
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface AnaSayfaProps {}

export function AnaSayfa(props: AnaSayfaProps) {
  return (
    <>
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-slate-950/70 backdrop-blur-lg flex justify-between items-center px-6 h-16 max-w-none text-blue-500 shadow-none">
      <div className="text-lg font-bold tracking-tighter text-slate-50 font-sans antialiased">
                  The Archive
              </div>
      <div className="flex items-center gap-4 text-slate-400">
      <button className="hover:bg-slate-800/50 transition-colors p-2 rounded-full flex items-center justify-center">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>add</span>
      </button>
      <button className="hover:bg-slate-800/50 transition-colors p-2 rounded-full flex items-center justify-center">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>delete</span>
      </button>
      <button className="hover:bg-slate-800/50 transition-colors p-2 rounded-full flex items-center justify-center">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>settings</span>
      </button>
      </div>
      </header>
      {/* Main Content */}
      <main className="flex-grow container mx-auto px-6 py-8 flex flex-col gap-12 max-w-4xl">
      {/* Counter Section */}
      <section className="flex flex-col items-center justify-center py-12 gap-8">
      <div className="flex items-start gap-4">
      <div className="text-[120px] font-display font-semibold tracking-[-0.04em] text-on-surface leading-none">
                          42
                      </div>
      </div>
      <div className="flex flex-row gap-4 items-center justify-center">
      <button className="bg-surface-container-highest text-on-surface hover:bg-primary-container hover:text-on-primary-container transition-colors px-8 py-4 rounded-full text-xl font-medium flex items-center gap-2 shadow-[0_8px_32px_rgba(180,197,255,0.08)]">
      <span className="material-symbols-outlined">remove</span>
                          -1
                      </button>
      <button className="bg-primary-container text-on-primary-container hover:bg-primary transition-colors px-8 py-4 rounded-full text-xl font-medium flex items-center gap-2 shadow-[0_8px_32px_rgba(37,99,235,0.2)]">
      <span className="material-symbols-outlined">add</span>
                          +1
                      </button>
      </div>
      <button className="text-primary hover:text-primary-fixed transition-colors px-6 py-2 rounded-full text-sm font-medium tracking-wide">
                      Sıfırla
                  </button>
      </section>
      {/* Daily Notes Section */}
      <section className="flex flex-col gap-6">
      <h2 className="text-xl font-headline font-semibold text-on-surface-variant tracking-tight pl-2 border-l-4 border-primary-container">
                      Günlük Kayıtlar
                  </h2>
      <div className="flex flex-col gap-4">
      {/* Log Entry 1 */}
      <div className="bg-surface-container rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex flex-col gap-1">
      <span className="text-base font-body text-on-surface font-medium">Sayaç arttırıldı: 42</span>
      <span className="text-sm font-label text-primary-fixed-dim">Manuel Güncelleme</span>
      </div>
      <div className="text-sm font-label text-on-surface-variant flex items-center gap-2">
      <span className="material-symbols-outlined text-[18px]">schedule</span>
                              12/05/2024 14:30
                          </div>
      </div>
      {/* Log Entry 2 */}
      <div className="bg-surface-container rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex flex-col gap-1">
      <span className="text-base font-body text-on-surface font-medium">Sayaç arttırıldı: 41</span>
      <span className="text-sm font-label text-primary-fixed-dim">Manuel Güncelleme</span>
      </div>
      <div className="text-sm font-label text-on-surface-variant flex items-center gap-2">
      <span className="material-symbols-outlined text-[18px]">schedule</span>
                              12/05/2024 10:15
                          </div>
      </div>
      {/* Log Entry 3 */}
      <div className="bg-surface-container rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex flex-col gap-1">
      <span className="text-base font-body text-on-surface font-medium">Sayaç sıfırlandı: 0</span>
      <span className="text-sm font-label text-error">Sistem Eylemi</span>
      </div>
      <div className="text-sm font-label text-on-surface-variant flex items-center gap-2">
      <span className="material-symbols-outlined text-[18px]">schedule</span>
                              11/05/2024 23:59
                          </div>
      </div>
      </div>
      </section>
      </main>
      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-8 py-4 pb-safe z-50 bg-slate-950/70 backdrop-blur-xl rounded-t-3xl shadow-[0_-4px_24px_rgba(37,99,235,0.08)]">
      <button className="flex flex-col items-center justify-center bg-blue-600/10 text-blue-400 rounded-full px-5 py-2 scale-95 duration-200">
      <span className="material-symbols-outlined mb-1">token</span>
      <span className="text-[11px] font-medium tracking-wide uppercase">Archive</span>
      </button>
      <button className="flex flex-col items-center justify-center text-slate-500 px-5 py-2 hover:text-slate-200 transition-all">
      <span className="material-symbols-outlined mb-1">edit_note</span>
      <span className="text-[11px] font-medium tracking-wide uppercase">Chronicle</span>
      </button>
      </nav>
    </>
  );
}
