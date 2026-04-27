// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Ayarlar Paneli
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface AyarlarPaneliProps {}

export function AyarlarPaneli(props: AyarlarPaneliProps) {
  return (
    <>
      {/* Background Mock Content (To show overlay context) */}
      <div className="flex-1 opacity-40 blur-[2px] transition-all duration-300 pointer-events-none flex flex-col">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-slate-950/70 backdrop-blur-lg flex justify-between items-center px-6 h-16 max-w-none text-blue-500 font-sans tracking-tight antialiased shadow-none bg-slate-900/40">
      <div className="text-lg font-bold tracking-tighter text-slate-50">The Archive</div>
      <div className="flex items-center gap-4 hidden md:flex">
      <span className="text-slate-400 font-semibold px-4 py-2">Archive</span>
      <span className="text-slate-400 px-4 py-2">Chronicle</span>
      </div>
      <div className="flex items-center gap-4">
      <span className="material-symbols-outlined text-slate-400 hover:bg-slate-800/50 transition-colors p-2 rounded-full">add</span>
      <span className="material-symbols-outlined text-slate-400 hover:bg-slate-800/50 transition-colors p-2 rounded-full">history</span>
      <span className="material-symbols-outlined text-blue-400 hover:bg-slate-800/50 transition-colors p-2 rounded-full opacity-80 duration-150">settings</span>
      </div>
      </header>
      {/* Main Content Area Mock */}
      <main className="flex-1 mt-24 px-8 grid grid-cols-1 md:grid-cols-12 gap-8 max-w-7xl mx-auto w-full">
      <div className="md:col-span-8 flex flex-col gap-6">
      <div className="bg-surface-container rounded-xl p-8 min-h-[300px]"></div>
      <div className="bg-surface-container rounded-xl p-8 min-h-[200px]"></div>
      </div>
      <div className="md:col-span-4 flex flex-col gap-6">
      <div className="bg-surface-container-low rounded-xl p-8 min-h-[400px]"></div>
      </div>
      </main>
      {/* BottomNavBar (Mobile Only Mock) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-8 py-4 pb-safe bg-slate-950/70 backdrop-blur-xl text-blue-500 text-[11px] font-medium tracking-wide uppercase z-50 rounded-t-3xl bg-slate-900/50 shadow-[0_-4px_24px_rgba(37,99,235,0.08)]">
      <div className="flex flex-col items-center justify-center text-slate-500 px-5 py-2 hover:text-slate-200 transition-all">
      <span className="material-symbols-outlined mb-1">token</span>
      <span>Archive</span>
      </div>
      <div className="flex flex-col items-center justify-center text-slate-500 px-5 py-2 hover:text-slate-200 transition-all">
      <span className="material-symbols-outlined mb-1">edit_note</span>
      <span>Chronicle</span>
      </div>
      </nav>
      </div>
      {/* Settings Overlay Modal / Right Drawer */}
      <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-surface-dim/80 backdrop-blur-md transition-opacity duration-300"></div>
      {/* Outside Close Button */}
      <div className="relative z-10 flex items-start pt-6 pr-6">
      <button aria-label="Ayarları Kapat" className="p-4 bg-surface-container-high rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-colors shadow-[0_8px_32px_rgba(37,99,235,0.08)] flex items-center justify-center group">
      <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">close</span>
      </button>
      </div>
      {/* Right Panel Container */}
      <div className="relative z-10 w-full max-w-md h-full bg-surface-container-highest shadow-2xl flex flex-col">
      {/* Header */}
      <header className="px-8 py-10 flex flex-col gap-2">
      <h2 className="font-headline text-3xl font-extrabold text-on-surface tracking-tight">Ayarlar</h2>
      <p className="font-body text-on-surface-variant text-sm">Deneyiminizi kişiselleştirin.</p>
      </header>
      {/* Settings Content Area */}
      <div className="flex-1 overflow-y-auto px-8 pb-12 flex flex-col gap-10">
      {/* Theme Setting */}
      <section className="flex flex-col gap-4">
      <h3 className="font-label text-xs font-semibold text-primary-fixed-dim uppercase tracking-widest">Tema</h3>
      <div className="bg-surface-container rounded-xl p-1.5 flex flex-row gap-1 relative shadow-inner">
      {/* Option: Light (Unselected) */}
      <button className="flex-1 flex items-center justify-center gap-3 py-3 px-4 rounded-lg text-on-surface-variant hover:bg-surface-variant/50 transition-colors font-medium text-sm">
      <span className="material-symbols-outlined text-[20px]">light_mode</span>
                                  Açık
                              </button>
      {/* Option: Dark (Selected) */}
      <button className="flex-1 flex items-center justify-center gap-3 py-3 px-4 rounded-lg bg-primary-container text-on-primary-container font-medium text-sm shadow-[0_4px_12px_rgba(37,99,235,0.2)] transition-all">
      <span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>dark_mode</span>
                                  Koyu
                              </button>
      </div>
      </section>
      {/* Density Setting */}
      <section className="flex flex-col gap-4">
      <h3 className="font-label text-xs font-semibold text-primary-fixed-dim uppercase tracking-widest">Görünüm Yoğunluğu</h3>
      <div className="flex flex-col gap-3">
      {/* Option: Normal (Selected) */}
      <button className="flex items-center justify-between p-4 rounded-xl bg-surface-container border border-primary/20 bg-gradient-to-br from-primary/5 to-transparent transition-colors text-left group">
      <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center text-primary">
      <span className="material-symbols-outlined">density_medium</span>
      </div>
      <div className="flex flex-col">
      <span className="font-headline font-semibold text-on-surface text-sm">Normal</span>
      <span className="font-body text-xs text-on-surface-variant mt-0.5">Rahat okuma boşlukları</span>
      </div>
      </div>
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>radio_button_checked</span>
      </button>
      {/* Option: Compact (Unselected) */}
      <button className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors text-left group">
      <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-on-surface-variant group-hover:text-on-surface transition-colors">
      <span className="material-symbols-outlined">density_small</span>
      </div>
      <div className="flex flex-col">
      <span className="font-headline font-medium text-on-surface-variant group-hover:text-on-surface text-sm transition-colors">Kompakt</span>
      <span className="font-body text-xs text-outline mt-0.5">Daha fazla veri, daha az boşluk</span>
      </div>
      </div>
      <span className="material-symbols-outlined text-outline">radio_button_unchecked</span>
      </button>
      </div>
      </section>
      {/* Additional Decorative/Footer Element */}
      <div className="mt-auto pt-8 flex items-center justify-center text-outline-variant text-xs font-label">
                          Sistem Sürümü 2.4.1
                      </div>
      </div>
      </div>
      </div>
    </>
  );
}
