// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Boş Geçmiş
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface BosGecmisProps {}

export function BosGecmis(props: BosGecmisProps) {
  return (
    <>
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-slate-950/70 backdrop-blur-lg bg-slate-900/40 shadow-none font-sans tracking-tight antialiased">
      <div className="flex justify-between items-center px-6 h-16 w-full max-w-none">
      <h1 className="text-lg font-bold tracking-tighter text-slate-50 dark:text-slate-100">The Archive</h1>
      <div className="flex gap-4">
      <button className="text-blue-500 dark:text-blue-400 hover:bg-slate-800/50 transition-colors p-2 rounded-full active:opacity-80 duration-150">
      <span className="material-symbols-outlined">add</span>
      </button>
      <button className="text-blue-500 dark:text-blue-400 hover:bg-slate-800/50 transition-colors p-2 rounded-full active:opacity-80 duration-150">
      <span className="material-symbols-outlined">history</span>
      </button>
      <button className="text-blue-500 dark:text-blue-400 hover:bg-slate-800/50 transition-colors p-2 rounded-full active:opacity-80 duration-150">
      <span className="material-symbols-outlined">settings</span>
      </button>
      </div>
      </div>
      </header>
      <main className="flex-grow px-6 py-8 max-w-5xl mx-auto w-full flex flex-col gap-12">
      {/* Hero Counter Section (Asymmetrical Layout) */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end w-full">
      <div className="flex flex-col">
      <span className="font-label text-sm text-primary-fixed-dim uppercase tracking-wider mb-2">Current Value</span>
      <div className="font-display text-8xl md:text-[120px] font-bold tracking-[-0.04em] leading-none text-on-surface">
                          0
                      </div>
      </div>
      <div className="flex gap-4 mt-8 md:mt-0">
      <button className="bg-surface-container-highest text-on-surface p-6 rounded-3xl active:bg-primary-container transition-colors duration-200 shadow-[0_8px_32px_rgba(180,197,255,0.08)] flex flex-col items-center justify-center min-w-[100px]">
      <span className="material-symbols-outlined text-4xl mb-2">remove</span>
      <span className="font-label text-sm text-primary-fixed-dim">Decrease</span>
      </button>
      <button className="bg-surface-container-highest text-on-surface p-6 rounded-3xl active:bg-primary-container transition-colors duration-200 shadow-[0_8px_32px_rgba(180,197,255,0.08)] flex flex-col items-center justify-center min-w-[100px]">
      <span className="material-symbols-outlined text-4xl mb-2">add</span>
      <span className="font-label text-sm text-primary-fixed-dim">Increase</span>
      </button>
      </div>
      </section>
      {/* Empty State Section */}
      <section className="flex-grow flex flex-col items-center justify-center bg-surface-container-low rounded-3xl p-12 min-h-[400px]">
      <div className="flex flex-col items-center text-center max-w-md">
      <span className="material-symbols-outlined text-7xl text-outline mb-6 opacity-50" style={{fontVariationSettings: "'FILL' 0"}}>history_edu</span>
      <h2 className="font-headline text-2xl font-semibold text-on-surface mb-3">Henüz kayıt yok</h2>
      <p className="font-body text-on-surface-variant text-lg leading-relaxed">
                          İşlem yaparak ilk kaydınızı oluşturun.
                      </p>
      <button className="mt-8 bg-gradient-to-br from-primary to-primary-container text-on-primary-container px-8 py-4 rounded-full font-label font-medium tracking-wide shadow-[0_8px_32px_rgba(37,99,235,0.2)] hover:opacity-90 transition-opacity flex items-center gap-2">
      <span className="material-symbols-outlined">add_circle</span>
                          Yeni Kayıt Ekle
                      </button>
      </div>
      </section>
      </main>
      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 rounded-t-3xl bg-slate-950/70 backdrop-blur-xl bg-slate-900/50 shadow-[0_-4px_24px_rgba(37,99,235,0.08)] text-[11px] font-medium tracking-wide uppercase">
      <div className="fixed bottom-0 left-0 w-full flex justify-around items-center px-8 py-4 pb-safe">
      <button className="flex flex-col items-center justify-center bg-blue-600/10 text-blue-400 rounded-full px-5 py-2 active:scale-95 duration-200">
      <span className="material-symbols-outlined mb-1" style={{fontVariationSettings: "'FILL' 1"}}>token</span>
                      Archive
                  </button>
      <button className="flex flex-col items-center justify-center text-slate-500 px-5 py-2 hover:text-slate-200 transition-all active:scale-95 duration-200">
      <span className="material-symbols-outlined mb-1" style={{fontVariationSettings: "'FILL' 0"}}>edit_note</span>
                      Chronicle
                  </button>
      </div>
      </nav>
    </>
  );
}
