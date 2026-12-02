import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  List,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  INITIAL_FORM_DATA,
  ONBOARDING_STEPS,
  PHASES,
  PrototypeFormData,
  SAVINGS_PRODUCTS,
} from './data/steps';
import { PhoneFrame } from './components/PhoneFrame';
import { WondrPhoneScreens } from './components/screens/WondrPhoneScreens';
import { WondrLogo } from './components/illustrations/WondrIllustrations';

const DARK_STATUS_STEPS = new Set(['11_ambil_foto_ektp', '14_verifikasi_wajah_kamera']);

const SHORT_PHASE_LABELS: Record<string, string> = {
  persiapan: 'Persiapan',
  registrasi: 'Registrasi & OTP',
  kyc: 'Verifikasi e-KTP & Wajah',
  keamanan: 'Keamanan Akun',
  tabungan: 'Tabungan & Aktivasi',
};

function getStatusBarBg(stepId: string): string {
  if (stepId === '11_ambil_foto_ektp') return '#221F1D';
  if (stepId === '14_verifikasi_wajah_kamera') return '#222426';
  if (stepId === '18_pilih_tabungan_multicurrency') return '#E9E4FA';
  if (stepId === '19_pilih_tabungan_taplus_bisnis') return '#FFE596';
  if (stepId === '20_pilih_tabungan_taplus') return '#C8EFE9';
  return '#FFFFFF';
}

export default function App() {
  const urlParams = useMemo(() => new URLSearchParams(window.location.search), []);
  const exportMode = urlParams.get('export');
  const exportStepParam = urlParams.get('step');

  const initialStepIndex = useMemo(() => {
    if (exportStepParam) {
      const idx = ONBOARDING_STEPS.findIndex((s) => s.id === exportStepParam);
      if (idx >= 0) return idx;
    }
    return 0;
  }, [exportStepParam]);

  const [stepIndex, setStepIndex] = useState(initialStepIndex);
  const [formData, setFormData] = useState<PrototypeFormData>(() => ({
    ...INITIAL_FORM_DATA,
    wondrPin: exportMode === 'hd' ? '2580' : '',
    hasSignature: exportMode === 'hd',
  }));
  const [mobileSheet, setMobileSheet] = useState<'none' | 'steps' | 'guide'>('none');
  const [showMoreInfo, setShowMoreInfo] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);

  const activeStepItemRef = useRef<HTMLButtonElement | null>(null);

  const currentStep = ONBOARDING_STEPS[stepIndex] || ONBOARDING_STEPS[0];
  const currentPhaseLabel = SHORT_PHASE_LABELS[currentStep.phase] || 'Alur';

  const updateData = (patch: Partial<PrototypeFormData>) => {
    setFormData((prev) => ({ ...prev, ...patch }));
  };

  const goToStep = (stepId: string) => {
    const idx = ONBOARDING_STEPS.findIndex((s) => s.id === stepId);
    if (idx >= 0) {
      setStepIndex(idx);
    }
  };

  const handleReset = () => {
    setFormData({ ...INITIAL_FORM_DATA });
    setStepIndex(0);
    setShowMoreInfo(false);
    setMobileSheet('none');
  };

  useEffect(() => {
    setShowMoreInfo(false);
  }, [stepIndex]);

  useEffect(() => {
    if (!exportMode && activeStepItemRef.current) {
      activeStepItemRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [stepIndex, exportMode]);

  useEffect(() => {
    if (exportMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight' && stepIndex < ONBOARDING_STEPS.length - 1) {
        setStepIndex((i) => i + 1);
      } else if (e.key === 'ArrowLeft' && stepIndex > 0) {
        setStepIndex((i) => i - 1);
      } else if (e.key === 'Escape') {
        setMobileSheet('none');
        setShowCompareModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepIndex, exportMode]);

  const isDark = DARK_STATUS_STEPS.has(currentStep.id);
  const statusBg = getStatusBarBg(currentStep.id);
  const isSavingsStep =
    currentStep.id === '18_pilih_tabungan_multicurrency' ||
    currentStep.id === '19_pilih_tabungan_taplus_bisnis' ||
    currentStep.id === '20_pilih_tabungan_taplus';

  // =========================================================================
  // HD EXPORT MODE — Crisp Portrait Card for WhatsApp/Group Sharing
  // =========================================================================
  if (exportMode === 'hd') {
    return (
      <div
        id="export-canvas"
        className="w-[460px] h-[880px] relative overflow-hidden flex flex-col items-center justify-between py-5 px-5 bg-gradient-to-br from-[#FFF7F0] via-[#F7FCFB] to-[#EEF9F8]"
      >
        <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#F58220]/14 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-[#45D0C8]/18 blur-2xl" />

        <div className="relative z-10 w-full flex items-center justify-between gap-2 pb-1">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2.5 py-1 rounded-full bg-[#14191A] text-white text-[11px] font-extrabold tracking-wide shrink-0">
              LANGKAH {currentStep.number} / {ONBOARDING_STEPS.length}
            </span>
            <span className="text-[12.5px] font-extrabold text-[#14191A] truncate">
              {currentStep.shortTitle}
            </span>
          </div>
          <div className="shrink-0">
            <WondrLogo size="sm" />
          </div>
        </div>

        <div className="relative z-10 my-auto">
          <PhoneFrame darkStatus={isDark} statusBarBg={statusBg}>
            <WondrPhoneScreens
              stepId={currentStep.id}
              data={formData}
              updateData={updateData}
              goToStep={goToStep}
              onReset={handleReset}
              showHints={false}
              isExportMode
            />
          </PhoneFrame>
        </div>

        <div className="relative z-10 w-full rounded-2xl bg-white/95 border border-gray-200/80 px-4 py-2.5 shadow-sm flex items-center justify-between gap-2.5">
          <div className="min-w-0 flex-1">
            <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[#0EA5A0]">
              Panduan Buka Rekening wondr by BNI
            </span>
            <span className="block text-[11.2px] leading-snug font-bold text-[#14191A]">
              {currentStep.highlightAction}
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-orange-50 text-[#F58220] text-[10px] font-extrabold shrink-0">
            Ref {currentStep.videoTimestamp}
          </span>
        </div>
      </div>
    );
  }

  // Reusable Guide Content (used in Desktop Right Column + Mobile Bottom Sheet)
  const renderGuideContent = () => (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0EA5A0]">
          Langkah {currentStep.number} · {currentPhaseLabel}
        </p>
        <h2 className="mt-1.5 text-[19px] font-extrabold text-[#14191A] leading-snug tracking-tight">
          {currentStep.title}
        </h2>
      </div>

      <div className="border-l-2 border-[#F58220]/75 pl-4">
        <p className="text-[13.5px] leading-[1.68] text-[#2C3135]">{currentStep.scriptSatpam}</p>
      </div>

      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-gray-400 mb-2.5">
          Di Layar Ini
        </p>
        <ul className="space-y-2">
          {currentStep.actionsOnScreen.map((act, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-gray-600"
            >
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0EA5A0] shrink-0" />
              <span>{act}</span>
            </li>
          ))}
        </ul>
      </div>

      {isSavingsStep && (
        <div className="pt-2 border-t border-black/[0.06] space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-gray-400 mb-2">
            Pilih Produk
          </p>
          {SAVINGS_PRODUCTS.map((p) => {
            const active = currentStep.id === p.stepId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  goToStep(p.stepId);
                  setMobileSheet('none');
                }}
                className={`w-full text-left px-3 py-2 rounded-xl flex items-center justify-between text-[12px] transition cursor-pointer ${
                  active
                    ? 'bg-white font-bold text-[#14191A] ring-1 ring-black/[0.08] shadow-xs'
                    : 'text-gray-500 hover:bg-black/[0.03]'
                }`}
              >
                <span>{p.name}</span>
                <span className="text-[11px] text-gray-400">{p.adminFee}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="pt-3 border-t border-black/[0.06]">
        <button
          type="button"
          onClick={() => setShowMoreInfo((v) => !v)}
          className="w-full flex items-center justify-between text-[12px] font-semibold text-gray-500 hover:text-[#14191A] transition cursor-pointer"
        >
          <span>Tips &amp; FAQ ({currentStep.faqs.length})</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${showMoreInfo ? 'rotate-180' : ''}`}
          />
        </button>

        {showMoreInfo && (
          <div className="mt-3.5 space-y-3.5 text-[12px]">
            {currentStep.tipsNasabah.map((tip, i) => (
              <p key={`tip-${i}`} className="text-gray-500 leading-relaxed">
                <span className="font-semibold text-[#0EA5A0]">Tip: </span>
                {tip}
              </p>
            ))}
            {currentStep.faqs.map((faq, i) => (
              <div key={`faq-${i}`} className="space-y-0.5">
                <p className="font-bold text-[#14191A]">{faq.q}</p>
                <p className="text-gray-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  // Reusable Step List (used in Desktop Left Column + Mobile Bottom Sheet)
  const renderStepList = (onPick?: () => void) => (
    <div className="space-y-5">
      {PHASES.map((phase) => {
        const items = ONBOARDING_STEPS.filter((s) => s.phase === phase.id);
        return (
          <div key={phase.id}>
            <p className="px-2 mb-1.5 text-[10.5px] font-semibold text-gray-400 tracking-wide">
              {SHORT_PHASE_LABELS[phase.id]}
            </p>
            <ul className="space-y-0.5">
              {items.map((step) => {
                const idx = ONBOARDING_STEPS.findIndex((x) => x.id === step.id);
                const isActive = idx === stepIndex;
                const isPassed = idx < stepIndex;
                return (
                  <li key={step.id}>
                    <button
                      ref={isActive && !onPick ? activeStepItemRef : null}
                      type="button"
                      onClick={() => {
                        setStepIndex(idx);
                        onPick?.();
                      }}
                      className={`w-full text-left px-2.5 py-2 lg:py-1.5 rounded-lg flex items-center gap-2.5 text-[13px] lg:text-[12.5px] transition cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#14191A] font-bold shadow-[0_1px_3px_rgba(15,23,42,0.06)] ring-1 ring-black/[0.06]'
                          : isPassed
                          ? 'text-gray-400 hover:text-gray-700 hover:bg-black/[0.025] font-medium'
                          : 'text-gray-600 hover:text-[#14191A] hover:bg-black/[0.025] font-medium'
                      }`}
                    >
                      <span
                        className={`text-[10.5px] tabular-nums w-4 shrink-0 ${
                          isActive
                            ? 'text-[#0EA5A0] font-extrabold'
                            : 'text-gray-300 font-semibold'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span className="truncate">{step.shortTitle}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      {/* =====================================================================
          MOBILE & TABLET NATIVE FULL-SCREEN MODE (< lg)
          Feels 100% like using the real wondr app on a smartphone (no fake bezel!)
         ===================================================================== */}
      <div
        className={`lg:hidden h-[100dvh] w-full flex flex-col overflow-hidden ${
          isDark ? 'bg-[#221F1D]' : 'bg-[#F7F8FA] md:bg-[#F1F4F7]'
        }`}
      >
        {/* Sleek Minimal Satpam Utility Bar */}
        <div
          className={`shrink-0 z-30 border-b backdrop-blur-md ${
            isDark
              ? 'bg-[#18181A]/95 border-white/10 text-white'
              : 'bg-white/95 border-black/[0.06] text-[#14191A]'
          }`}
          style={{ paddingTop: 'env(safe-area-inset-top)' }}
        >
          <div className="w-full md:max-w-[430px] mx-auto px-3.5 h-11 flex items-center justify-between gap-2">
            {/* Left: Alur Step Picker */}
            <button
              type="button"
              onClick={() => setMobileSheet(mobileSheet === 'steps' ? 'none' : 'steps')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-bold transition cursor-pointer ${
                isDark
                  ? 'bg-white/10 hover:bg-white/15 text-white'
                  : 'bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#14191A]'
              }`}
            >
              <List className="w-3.5 h-3.5 text-[#0EA5A0]" />
              <span className="tabular-nums">
                {currentStep.number}/{ONBOARDING_STEPS.length}
              </span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            {/* Right: Quick Nav + Panduan + Reset */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={stepIndex === 0}
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                aria-label="Langkah sebelumnya"
                className={`w-7 h-7 rounded-full flex items-center justify-center disabled:opacity-30 cursor-pointer ${
                  isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={stepIndex === ONBOARDING_STEPS.length - 1}
                onClick={() =>
                  setStepIndex((i) => Math.min(ONBOARDING_STEPS.length - 1, i + 1))
                }
                aria-label="Langkah berikutnya"
                className={`w-7 h-7 rounded-full flex items-center justify-center disabled:opacity-30 cursor-pointer ${
                  isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                }`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setMobileSheet(mobileSheet === 'guide' ? 'none' : 'guide')}
                className={`ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11.5px] font-bold transition cursor-pointer ${
                  mobileSheet === 'guide'
                    ? 'bg-[#0EA5A0] text-white'
                    : isDark
                    ? 'bg-white/10 hover:bg-white/15 text-white'
                    : 'bg-teal-50 text-[#0B7E79] hover:bg-teal-100'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Panduan</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset simulasi"
                className={`w-7 h-7 rounded-full flex items-center justify-center cursor-pointer ${
                  isDark ? 'text-white/70 hover:bg-white/10' : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Full-Bleed Native App Viewport */}
        <div className="flex-1 min-h-0 flex justify-center md:py-5 md:px-4 overflow-hidden">
          <div
            className={`w-full md:max-w-[430px] h-full flex flex-col overflow-hidden md:rounded-[34px] md:shadow-2xl md:ring-1 md:ring-black/10 ${
              isDark ? 'bg-[#221F1D]' : 'bg-white'
            }`}
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            <WondrPhoneScreens
              stepId={currentStep.id}
              data={formData}
              updateData={updateData}
              goToStep={goToStep}
              onReset={handleReset}
              showHints={false}
            />
          </div>
        </div>

        {/* Mobile Bottom Sheet: Alur Langkah */}
        {mobileSheet === 'steps' && (
          <div
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex flex-col justify-end"
            onClick={() => setMobileSheet('none')}
          >
            <div
              className="animate-sheet-up bg-[#F7F8FA] rounded-t-[26px] max-h-[80dvh] flex flex-col shadow-2xl overflow-hidden"
              style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-center pt-2.5 pb-1 shrink-0">
                <div className="w-10 h-1 rounded-full bg-gray-300" />
              </div>
              <div className="px-5 py-2.5 flex items-center justify-between border-b border-black/[0.06] shrink-0">
                <div>
                  <h3 className="text-[15px] font-extrabold text-[#14191A]">
                    Alur Pembukaan Rekening
                  </h3>
                  <p className="text-[11px] text-gray-500">
                    Ketuk tahap mana saja untuk langsung melompat
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileSheet('none');
                      setShowCompareModal(true);
                    }}
                    className="px-2.5 py-1 rounded-full bg-white border border-gray-200 text-[11px] font-bold text-[#0EA5A0] cursor-pointer"
                  >
                    Tabungan
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileSheet('none')}
                    className="p-1.5 rounded-full hover:bg-black/5 text-gray-500 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto panel-scroll px-4 py-4">
                {renderStepList(() => setMobileSheet('none'))}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Bottom Sheet: Panduan Satpam */}
        {mobileSheet === 'guide' && (
          <div
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex flex-col justify-end"
            onClick={() => setMobileSheet('none')}
          >
            <div
              className="animate-sheet-up bg-white rounded-t-[26px] max-h-[80dvh] flex flex-col shadow-2xl overflow-hidden"
              style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-center pt-2.5 pb-1 shrink-0">
                <div className="w-10 h-1 rounded-full bg-gray-300" />
              </div>
              <div className="px-5 py-2 flex items-center justify-between border-b border-black/[0.05] shrink-0">
                <span className="text-[12px] font-bold text-gray-400">Panduan Satpam</span>
                <button
                  type="button"
                  onClick={() => setMobileSheet('none')}
                  className="p-1.5 rounded-full hover:bg-black/5 text-gray-500 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto panel-scroll px-5 py-4">
                {renderGuideContent()}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* =====================================================================
          DESKTOP MINIMALIST 3-COLUMN STUDIO (lg+)
         ===================================================================== */}
      <div className="hidden lg:flex h-screen flex-col bg-[#F7F8FA] text-[#14191A] overflow-hidden">
        {/* Minimal Top Bar */}
        <header className="shrink-0 px-10 h-14 flex items-center justify-between border-b border-black/[0.05] bg-white/75 backdrop-blur-md z-20">
          <div className="flex items-center gap-3">
            <img src="/logo-bni.png" alt="BNI" className="h-5 w-auto object-contain" />
            <span className="h-4 w-px bg-gray-200" />
            <WondrLogo size="sm" />
            <span className="text-[12.5px] font-medium text-gray-400 pl-1">
              Simulasi Buka Rekening
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setShowCompareModal(true)}
              className="text-[12px] font-semibold text-gray-500 hover:text-[#14191A] transition cursor-pointer"
            >
              Info Tabungan
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-gray-500 hover:text-[#14191A] transition cursor-pointer"
              title="Mulai ulang dari awal"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </header>

        {/* Main 3-Column Stage */}
        <main className="flex-1 max-w-[1360px] w-full mx-auto px-10 grid grid-cols-[240px_1fr_310px] xl:grid-cols-[260px_1fr_340px] gap-8 overflow-hidden">
          {/* LEFT — Minimal Stepper */}
          <aside className="flex flex-col py-6 h-full overflow-hidden">
            <div className="flex items-center justify-between px-2 mb-4 shrink-0">
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-gray-400">
                Alur ({ONBOARDING_STEPS.length})
              </span>
              <span className="text-[11px] font-semibold text-[#0EA5A0]">
                {currentStep.number}/{ONBOARDING_STEPS.length}
              </span>
            </div>
            <nav className="flex-1 overflow-y-auto panel-scroll pr-2">{renderStepList()}</nav>
          </aside>

          {/* CENTER — Hero iPhone Prototype */}
          <section className="flex flex-col items-center justify-center py-4 h-full">
            <div className="flex flex-col items-center justify-center my-auto">
              <div className="origin-center scale-[0.9] xl:scale-[0.95] 2xl:scale-100 [@media(max-height:840px)]:scale-[0.82] [@media(max-height:720px)]:scale-[0.70] [@media(max-height:640px)]:scale-[0.62] -my-6 [@media(max-height:840px)]:-my-12 [@media(max-height:720px)]:-my-22 [@media(max-height:640px)]:-my-28 transition-transform">
                <PhoneFrame darkStatus={isDark} statusBarBg={statusBg}>
                  <WondrPhoneScreens
                    stepId={currentStep.id}
                    data={formData}
                    updateData={updateData}
                    goToStep={goToStep}
                    onReset={handleReset}
                    showHints={false}
                  />
                </PhoneFrame>
              </div>

              <div className="mt-4 flex items-center gap-1 bg-white rounded-full p-1 shadow-[0_2px_10px_rgba(15,23,42,0.06)] ring-1 ring-black/[0.06]">
                <button
                  type="button"
                  disabled={stepIndex === 0}
                  onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                  aria-label="Sebelumnya"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-30 transition cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-3 text-[11.5px] font-bold tabular-nums text-gray-600">
                  {currentStep.number} / {ONBOARDING_STEPS.length}
                </span>
                <button
                  type="button"
                  disabled={stepIndex === ONBOARDING_STEPS.length - 1}
                  onClick={() =>
                    setStepIndex((i) => Math.min(ONBOARDING_STEPS.length - 1, i + 1))
                  }
                  aria-label="Berikutnya"
                  className="w-8 h-8 rounded-full flex items-center justify-center bg-[#14191A] text-white hover:bg-black disabled:opacity-30 transition cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>

          {/* RIGHT — Minimal Editorial Guide */}
          <aside className="flex flex-col justify-center py-6 h-full overflow-hidden">
            <div className="overflow-y-auto panel-scroll pr-1 max-h-full">
              {renderGuideContent()}
            </div>
          </aside>
        </main>
      </div>

      {/* Modal Perbandingan Tabungan (Shared Desktop + Mobile) */}
      {showCompareModal && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowCompareModal(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden border border-black/[0.06] max-h-[85dvh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
              <h2 className="text-[15px] font-extrabold text-[#14191A]">
                Perbandingan 3 Jenis Tabungan
              </h2>
              <button
                type="button"
                onClick={() => setShowCompareModal(false)}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 grid sm:grid-cols-3 gap-3 overflow-y-auto">
              {SAVINGS_PRODUCTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    updateData({ selectedProduct: p.id });
                    goToStep(p.stepId);
                    setShowCompareModal(false);
                  }}
                  className="text-left rounded-2xl border border-gray-200 hover:border-[#0EA5A0] p-3.5 flex flex-col justify-between transition cursor-pointer"
                >
                  <div>
                    <p className="text-[13px] font-extrabold text-[#14191A]">{p.name}</p>
                    <p className="text-[11px] text-gray-500 mt-1 mb-3 leading-snug">
                      {p.cardHeadline}
                    </p>
                    <div className="space-y-1.5 text-[11.5px] border-t border-gray-100 pt-2">
                      <div>
                        <span className="text-gray-400 text-[10px] block">Saldo minimum</span>
                        <strong className="text-[#14191A]">{p.minBalance}</strong>
                      </div>
                      <div>
                        <span className="text-gray-400 text-[10px] block">Biaya admin</span>
                        <strong className="text-[#14191A]">{p.adminFee}</strong>
                      </div>
                    </div>
                  </div>
                  <span className="mt-3 text-[11px] font-bold text-[#0EA5A0]">Lihat layar →</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
