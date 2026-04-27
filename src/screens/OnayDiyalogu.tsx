// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Onay Diyalogu
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface OnayDiyaloguProps {}

export function OnayDiyalogu(props: OnayDiyaloguProps) {
  return (
    <>
      {/* Modal Backdrop / Scrim */}
      <div className="fixed inset-0 bg-surface-lowest/80 backdrop-blur-sm z-40 flex items-center justify-center p-4">
      {/* Confirmation Modal */}
      <div className="bg-surface-container-highest rounded-xl p-6 w-full max-w-sm shadow-[0_8px_32px_rgba(37,99,235,0.08)] ring-1 ring-outline-variant/15 flex flex-col gap-6 relative z-50">
      {/* Header & Content */}
      <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
      <span className="material-symbols-outlined text-error" style={{fontVariationSettings: "'FILL' 1"}}>warning</span>
      <h2 className="font-headline text-lg font-semibold text-on-surface tracking-tight">Geçmişi Temizle?</h2>
      </div>
      <p className="font-body text-md text-on-surface-variant leading-[1.6]">
                          Tüm kayıtlar silinecek. Bu işlem geri alınamaz.
                      </p>
      </div>
      {/* Actions */}
      <div className="flex items-center justify-end gap-3 mt-2">
      <button className="px-5 py-2.5 rounded-full font-label text-sm font-medium text-primary hover:bg-surface-bright transition-colors" type="button">
                          İptal
                      </button>
      <button className="px-5 py-2.5 rounded-full font-label text-sm font-medium bg-error-container text-on-error-container hover:opacity-90 transition-opacity" type="button">
                          Evet, Sil
                      </button>
      </div>
      </div>
      </div>
    </>
  );
}
