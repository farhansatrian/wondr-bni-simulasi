import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  CreditCard,
  Delete,
  Download,
  Eye,
  EyeOff,
  Info,
  Mail,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Sun,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import {
  PrototypeFormData,
  SAVINGS_PRODUCTS,
  SavingsProductId,
} from '../../data/steps';
import {
  EKtpCardSvg,
  EKtpHandIllustration,
  FaceCameraPortrait,
  FaceGuideIllustration,
  GlobalOnboardingIllustration,
  SavingsMulticurrencyArt,
  SavingsTaplusArt,
  SavingsTaplusBisnisArt,
  WelcomeCelebrationArt,
  WondrLogo,
  WondrZIllustration,
} from '../illustrations/WondrIllustrations';

interface WondrPhoneScreensProps {
  stepId: string;
  data: PrototypeFormData;
  updateData: (patch: Partial<PrototypeFormData>) => void;
  goToStep: (stepId: string) => void;
  onReset: () => void;
  showHints: boolean;
  isExportMode?: boolean;
}

const COUNTRY_CODES = [
  { code: '+62', flag: '🇮🇩', name: 'Indonesia' },
  { code: '+65', flag: '🇸🇬', name: 'Singapura' },
  { code: '+60', flag: '🇲🇾', name: 'Malaysia' },
  { code: '+81', flag: '🇯🇵', name: 'Jepang' },
  { code: '+82', flag: '🇰🇷', name: 'Korea Selatan' },
  { code: '+61', flag: '🇦🇺', name: 'Australia' },
  { code: '+1', flag: '🇺🇸', name: 'Amerika Serikat' },
];

const PrimaryCta: React.FC<{
  label: string;
  onClick: () => void;
  disabled?: boolean;
  hint?: boolean;
  className?: string;
}> = ({ label, onClick, disabled = false, hint = false, className = '' }) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    className={`w-full py-3.5 px-5 rounded-full text-[13.5px] font-bold transition-all active:scale-[0.985] ${
      disabled
        ? 'bg-[#ECEFF2] text-[#9CA3AF] cursor-not-allowed'
        : `bg-[#71DBD4] hover:bg-[#5CD2CA] text-[#14191A] cursor-pointer shadow-sm ${
            hint ? 'satpam-hint-ring' : ''
          }`
    } ${className}`}
  >
    {label}
  </button>
);

const TopBackBar: React.FC<{ onBack?: () => void; rightSlot?: React.ReactNode; dark?: boolean }> = ({
  onBack,
  rightSlot,
  dark = false,
}) => (
  <div className="flex items-center justify-between px-4 pt-1 pb-2 shrink-0 min-h-[38px]">
    {onBack ? (
      <button
        type="button"
        onClick={onBack}
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
          dark ? 'text-white hover:bg-white/10' : 'text-[#14191A] hover:bg-gray-100'
        }`}
        aria-label="Kembali"
      >
        <ArrowLeft className="w-[18px] h-[18px]" strokeWidth={2.2} />
      </button>
    ) : (
      <div className="w-8" />
    )}
    <div>{rightSlot}</div>
  </div>
);

const NumericPad: React.FC<{
  onDigit: (d: string) => void;
  onBackspace: () => void;
  suggestion?: string;
  onSuggestionClick?: () => void;
  style?: 'ios' | 'circle';
  hintSuggestion?: boolean;
}> = ({ onDigit, onBackspace, suggestion, onSuggestionClick, style = 'ios', hintSuggestion = false }) => {
  const keys = [
    { d: '1', sub: '' },
    { d: '2', sub: 'ABC' },
    { d: '3', sub: 'DEF' },
    { d: '4', sub: 'GHI' },
    { d: '5', sub: 'JKL' },
    { d: '6', sub: 'MNO' },
    { d: '7', sub: 'PQRS' },
    { d: '8', sub: 'TUV' },
    { d: '9', sub: 'WXYZ' },
  ];

  if (style === 'circle') {
    return (
      <div className="px-7 pt-2 pb-3 select-none">
        <div className="grid grid-cols-3 gap-y-3.5 gap-x-6 justify-items-center">
          {keys.map((k) => (
            <button
              key={k.d}
              type="button"
              onClick={() => onDigit(k.d)}
              className="w-[54px] h-[54px] rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] active:scale-95 flex items-center justify-center text-[20px] font-bold text-[#14191A] transition cursor-pointer"
            >
              {k.d}
            </button>
          ))}
          <div />
          <button
            type="button"
            onClick={() => onDigit('0')}
            className="w-[54px] h-[54px] rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] active:scale-95 flex items-center justify-center text-[20px] font-bold text-[#14191A] transition cursor-pointer"
          >
            0
          </button>
          <button
            type="button"
            onClick={onBackspace}
            aria-label="Hapus"
            className="w-[54px] h-[54px] rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] active:scale-95 flex items-center justify-center text-[#14191A] transition cursor-pointer"
          >
            <Delete className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#D5D8DD] pt-1.5 pb-2 px-1.5 shrink-0 select-none">
      {suggestion && (
        <div className="flex justify-center pb-1.5">
          <button
            type="button"
            onClick={onSuggestionClick}
            className={`px-4 py-1 rounded-md bg-white/85 hover:bg-white text-[13px] font-bold text-[#14191A] tracking-wider shadow-xs cursor-pointer transition ${
              hintSuggestion ? 'satpam-hint-ring' : ''
            }`}
          >
            {suggestion}
          </button>
        </div>
      )}
      <div className="grid grid-cols-3 gap-1.5">
        {keys.map((k) => (
          <button
            key={k.d}
            type="button"
            onClick={() => onDigit(k.d)}
            className="h-[42px] rounded-[6px] bg-white hover:bg-gray-50 active:bg-gray-200 shadow-[0_1px_0_rgba(0,0,0,0.22)] flex flex-col items-center justify-center leading-none cursor-pointer"
          >
            <span className="text-[18px] font-semibold text-[#14191A]">{k.d}</span>
            {k.sub && <span className="text-[8px] font-bold tracking-widest text-gray-500 mt-0.5">{k.sub}</span>}
          </button>
        ))}
        <div />
        <button
          type="button"
          onClick={() => onDigit('0')}
          className="h-[42px] rounded-[6px] bg-white hover:bg-gray-50 active:bg-gray-200 shadow-[0_1px_0_rgba(0,0,0,0.22)] flex items-center justify-center text-[18px] font-semibold text-[#14191A] cursor-pointer"
        >
          0
        </button>
        <button
          type="button"
          onClick={onBackspace}
          aria-label="Hapus"
          className="h-[42px] rounded-[6px] flex items-center justify-center text-[#14191A] hover:bg-black/5 active:bg-black/10 cursor-pointer"
        >
          <Delete className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export const WondrPhoneScreens: React.FC<WondrPhoneScreensProps> = ({
  stepId,
  data,
  updateData,
  goToStep,
  onReset,
  showHints,
  isExportMode = false,
}) => {
  const [showCountryMenu, setShowCountryMenu] = useState(false);
  const [showIkdModal, setShowIkdModal] = useState(false);
  const [ktpFlash, setKtpFlash] = useState(false);
  const [facePhase, setFacePhase] = useState<'idle' | 'blinking' | 'loading' | 'done'>('idle');
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [dataPersonalExpanded, setDataPersonalExpanded] = useState(true);
  const [copiedRek, setCopiedRek] = useState(false);
  const [downloadedReceipt, setDownloadedReceipt] = useState(false);
  const [activeDebitField, setActiveDebitField] = useState<'pin' | 'confirm'>('pin');
  const [showBerandaModal, setShowBerandaModal] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  const showTempToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2600);
  };

  // Reset transient states when changing steps
  useEffect(() => {
    setShowCountryMenu(false);
    setShowIkdModal(false);
    setFacePhase('idle');
    setShowBerandaModal(false);
  }, [stepId]);

  // Pre-draw realistic sample signature on signature step in export mode or when requested
  const drawSampleSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#14191A';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.font = 'italic 46px "Brush Script MT", "Snell Roundhand", "Segoe Script", Georgia, serif';
    ctx.fillStyle = '#14191A';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Putra N', canvas.width / 2, canvas.height / 2);
    updateData({ hasSignature: true });
  };

  useEffect(() => {
    if (stepId === '23_tanda_tangan_digital' && (isExportMode || data.hasSignature)) {
      const t = setTimeout(() => {
        drawSampleSignature();
      }, 40);
      return () => clearTimeout(t);
    }
  }, [stepId, isExportMode]);

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    updateData({ hasSignature: false });
  };

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handleSigPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pt = getCanvasPoint(e);
    isDrawingRef.current = true;
    ctx.strokeStyle = '#14191A';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
  };

  const handleSigPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    const pt = getCanvasPoint(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    if (!data.hasSignature) updateData({ hasSignature: true });
  };

  const handleSigPointerUp = () => {
    isDrawingRef.current = false;
  };

  const activeProduct =
    SAVINGS_PRODUCTS.find((p) => p.id === data.selectedProduct) || SAVINGS_PRODUCTS[2];

  // =========================================================================
  // 01 & 02 — ONBOARDING SLIDES
  // =========================================================================
  if (stepId === '01_onboarding_mulai_sekarang' || stepId === '02_onboarding_wondrz') {
    const isSlide2 = stepId === '02_onboarding_wondrz';
    return (
      <div className="flex-1 flex flex-col bg-white px-5 pt-3 pb-5 lg:pt-2 lg:pb-3 justify-between overflow-y-auto phone-scroll">
        <div>
          {/* Top bar: wondr logo + ID/EN toggle */}
          <div className="flex items-center justify-between mb-3">
            <WondrLogo size="md" />
            <button
              type="button"
              onClick={() => updateData({ lang: data.lang === 'ID' ? 'EN' : 'ID' })}
              className="flex items-center gap-1 px-1 py-0.5 rounded-full border border-[#71DBD4] bg-[#F0FDFA] cursor-pointer"
              title="Ganti bahasa"
            >
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
                  data.lang === 'ID' ? 'bg-[#71DBD4] text-[#14191A]' : 'text-gray-400'
                }`}
              >
                ID
              </span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold transition ${
                  data.lang === 'EN' ? 'bg-[#71DBD4] text-[#14191A]' : 'text-gray-400'
                }`}
              >
                EN
              </span>
            </button>
          </div>

          {/* Story progress bar */}
          <div className="flex items-center gap-1.5 mb-6">
            <button
              type="button"
              onClick={() => goToStep('01_onboarding_mulai_sekarang')}
              className={`h-[3.5px] rounded-full transition-all cursor-pointer ${
                !isSlide2 ? 'w-12 bg-[#0EA5A0]' : 'w-8 bg-gray-200 hover:bg-gray-300'
              }`}
              aria-label="Slide 1"
            />
            <button
              type="button"
              onClick={() => goToStep('02_onboarding_wondrz')}
              className={`h-[3.5px] rounded-full transition-all cursor-pointer ${
                isSlide2 ? 'w-12 bg-[#0EA5A0]' : 'w-8 bg-gray-200 hover:bg-gray-300'
              }`}
              aria-label="Slide 2"
            />
            <div className="h-[3.5px] w-8 rounded-full bg-gray-100" />
          </div>

          {/* Headline & Copy */}
          {!isSlide2 ? (
            <>
              <h1 className="text-[21px] font-extrabold leading-[1.24] text-[#14191A] tracking-tight">
                {data.lang === 'ID'
                  ? 'Siap jadi global bareng wondr!'
                  : 'Ready to go global with wondr!'}
              </h1>
              <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#4B5563]">
                {data.lang === 'ID'
                  ? 'Nabung 13 mata uang, transaksi di mana aja, dan kembangin aset, semua bisa.'
                  : 'Save in 13 currencies, transact anywhere, and grow your assets effortlessly.'}
              </p>
              <div className="mt-5">
                <GlobalOnboardingIllustration />
              </div>
            </>
          ) : (
            <>
              <h1 className="text-[21px] font-extrabold leading-[1.24] text-[#14191A] tracking-tight">
                Jadi bestie di dunia finansial anak dengan wondrZ
              </h1>
              <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#4B5563]">
                Dari uang jajan sampai target impian anak, semua bisa didampingi bersama orang tua.
              </p>
              <div className="mt-5">
                <WondrZIllustration />
              </div>
            </>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="pt-4 space-y-3">
          <PrimaryCta
            label={data.lang === 'ID' ? 'Mulai Sekarang' : 'Get Started'}
            onClick={() => goToStep('03_syarat_ketentuan_atas')}
            hint={showHints}
          />
          <p className="text-center text-[11.5px] text-[#4B5563]">
            Punya kode?{' '}
            <button
              type="button"
              onClick={() => goToStep('06_popup_kode_referral')}
              className="font-bold text-[#F58220] underline underline-offset-2 cursor-pointer"
            >
              Masukkan di sini
            </button>
          </p>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 03 — SYARAT & KETENTUAN (TOP)
  // =========================================================================
  if (stepId === '03_syarat_ketentuan_atas') {
    return (
      <div className="flex-1 flex flex-col bg-white relative overflow-hidden">
        <TopBackBar onBack={() => goToStep('01_onboarding_mulai_sekarang')} />
        <div className="flex-1 overflow-y-auto phone-scroll px-5 pb-16">
          <h1 className="text-[19px] font-extrabold leading-snug text-[#14191A]">
            Syarat dan Ketentuan Penggunaan wondr by BNI
          </h1>
          <p className="text-[11px] text-[#6B7280] mt-1 mb-4">Diperbarui pada 29 Juni 2024</p>

          <p className="text-[11.5px] leading-relaxed text-[#374151] mb-4">
            Syarat dan ketentuan ini mengatur ketentuan-ketentuan mengenai Pendaftaran untuk menjadi
            Pengguna Aplikasi wondr by BNI, Ketentuan Perlindungan Data Pribadi &amp; Kebijakan
            Privasi, Ketentuan Umum &amp; Persyaratan Pembukaan Rekening melalui Electronic Channel
            dan hal-hal lainnya yang berkaitan dengan Aplikasi.
          </p>

          <h2 className="text-[13px] font-bold text-[#0EA5A0] mb-2">1. Definisi</h2>
          <ul className="space-y-2.5 text-[11.3px] leading-relaxed text-[#374151] list-disc pl-4">
            <li>
              Aplikasi wondr by BNI adalah fasilitas elektronik channel yang dimiliki, dikembangkan,
              dan dikelola oleh Bank serta dapat diakses dan digunakan oleh Pengguna untuk melakukan
              Transaksi Finansial dan/atau Transaksi Non Finansial melalui Smartphone.
            </li>
            <li>
              Bank adalah PT Bank Negara Indonesia (Persero) Tbk yang meliputi kantor pusat dan
              kantor cabang serta kantor lainnya yang merupakan bagian yang tidak terpisahkan dari
              PT Bank Negara Indonesia (Persero) Tbk.
            </li>
            <li>
              BNI Call Officer (BCO) adalah petugas-petugas dari BNI Customer Experience Center
              sebagai penerima komplain yang disampaikan oleh Pengguna.
            </li>
            <li>
              BNI Call adalah layanan 24 jam yang dapat diakses Nasabah dengan mudah dalam
              berinteraksi dengan Bank melalui saluran telepon 1500046.
            </li>
          </ul>
        </div>

        {/* Floating black circular scroll-down button */}
        <button
          type="button"
          onClick={() => goToStep('04_syarat_ketentuan_setuju')}
          className={`absolute right-4 bottom-5 w-10 h-10 rounded-full bg-[#14191A] text-white shadow-lg flex items-center justify-center hover:bg-black transition cursor-pointer ${
            showHints ? 'satpam-hint-ring' : ''
          }`}
          title="Gulir ke bagian persetujuan"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
      </div>
    );
  }

  // =========================================================================
  // 04 — SYARAT & KETENTUAN (PERSETUJUAN & SAYA SETUJU)
  // =========================================================================
  if (stepId === '04_syarat_ketentuan_setuju') {
    return (
      <div className="flex-1 flex flex-col bg-white overflow-hidden">
        <TopBackBar onBack={() => goToStep('03_syarat_ketentuan_atas')} />
        <div className="flex-1 overflow-y-auto phone-scroll px-5 pb-4">
          <h2 className="text-[14px] font-bold text-[#0EA5A0] mb-2">Hubungi kami</h2>
          <p className="text-[11.3px] leading-relaxed text-[#374151] mb-2">
            Pengguna dapat menghubungi kami melalui kanal sebagai berikut:
          </p>
          <p className="text-[11.3px] leading-relaxed text-[#374151] mb-4">
            Layanan Pengguna BNI Call pada:
            <br />
            Telepon di <span className="font-semibold">1500046</span> atau e-mail di{' '}
            <span className="font-semibold">bnicall@bni.co.id</span>
            <br />
            Atau kunjungi cabang BNI terdekat. Perwakilan Petugas Pelindungan Data Pribadi (Data
            Protection Officer) yang ditunjuk oleh PT Bank Negara Indonesia (Persero), Tbk dapat
            dihubungi melalui BNI Call.
          </p>

          <div className="space-y-3.5 pt-2 border-t border-gray-100">
            {[
              {
                key: 'consentMain' as const,
                checked: data.consentMain,
                text: 'Saya sudah baca dan paham semua info di Pemberitahuan Privasi serta sepenuhnya paham & setuju atas Syarat & Ketentuan',
              },
              {
                key: 'consentPromoBni' as const,
                checked: data.consentPromoBni,
                text: 'Saya bersedia menerima promosi/info/penawaran produk/layanan BNI lainnya melalui sarana komunikasi pribadi Saya (antara lain telepon genggam/SMS/email/dan aplikasi chat lainnya).',
              },
              {
                key: 'consentPromoPartner' as const,
                checked: data.consentPromoPartner,
                text: 'Saya bersedia menerima promosi/info/penawaran produk/layanan dari Grup Usaha BNI dan/atau Mitra Usaha melalui sarana komunikasi pribadi Saya dan mengizinkan BNI memberikan Data Pribadi saya untuk kepentingan dimaksud.',
              },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-start gap-2.5 cursor-pointer select-none"
              >
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={item.checked}
                  onClick={() => updateData({ [item.key]: !item.checked })}
                  className={`mt-0.5 w-[18px] h-[18px] rounded-[4px] border shrink-0 flex items-center justify-center transition cursor-pointer ${
                    item.checked
                      ? 'bg-[#14191A] border-[#14191A] text-white'
                      : 'bg-white border-gray-400'
                  }`}
                >
                  {item.checked && <Check className="w-3 h-3" strokeWidth={3} />}
                </button>
                <span className="text-[11px] leading-[1.45] text-[#374151]">{item.text}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="px-5 pt-2 pb-3 bg-white border-t border-gray-100 shrink-0">
          <PrimaryCta
            label="Saya Setuju"
            disabled={!data.consentMain}
            onClick={() => goToStep('05_isi_nama_panggilan')}
            hint={showHints && data.consentMain}
          />
        </div>
      </div>
    );
  }

  // =========================================================================
  // 05 & 06 — NAMA PANGGILAN (+ POPUP KODE REFERRAL/PROMO)
  // =========================================================================
  if (stepId === '05_isi_nama_panggilan' || stepId === '06_popup_kode_referral') {
    const showReferralModal = stepId === '06_popup_kode_referral';
    return (
      <div className="flex-1 flex flex-col bg-white relative overflow-hidden">
        <TopBackBar
          onBack={() => goToStep('04_syarat_ketentuan_setuju')}
          rightSlot={
            <button
              type="button"
              onClick={() => goToStep('06_popup_kode_referral')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[10.5px] font-bold text-[#14191A] transition cursor-pointer"
            >
              <span>Punya kode referral/promo?</span>
              <Tag className="w-3.5 h-3.5 text-[#14191A]" />
            </button>
          }
        />

        <div className="flex-1 px-5 pt-2">
          <h1 className="text-[20px] font-extrabold text-[#14191A] tracking-tight">
            Siapa nama panggilan kamu?
          </h1>
          <p className="text-[12px] text-[#6B7280] mt-1 mb-5">
            Biar kami bisa nyapa kamu secara langsung!
          </p>

          <div className="rounded-xl border border-gray-300 focus-within:border-[#0EA5A0] px-3.5 py-2 transition bg-white">
            <label className="block text-[10.5px] text-[#6B7280] font-medium">Nama panggilan</label>
            <input
              type="text"
              value={data.nickname}
              onChange={(e) => updateData({ nickname: e.target.value })}
              placeholder="Contoh: Putra Nagara"
              className="w-full text-[14px] font-semibold text-[#14191A] outline-none bg-transparent pt-0.5"
            />
          </div>

          {data.referralCode && (
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[11px] font-semibold text-teal-800">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              Kode promo aktif: {data.referralCode}
            </div>
          )}
        </div>

        <div className="px-5 pb-3 pt-2 shrink-0">
          <PrimaryCta
            label="Lanjut"
            disabled={!data.nickname.trim()}
            onClick={() => goToStep('07_isi_nomor_hp')}
            hint={showHints && !showReferralModal}
          />
        </div>

        {/* Step 06: Bottom Sheet Popup Kode Referral/Promo */}
        {showReferralModal && (
          <div className="absolute inset-0 z-20 bg-black/45 flex flex-col justify-end">
            <div className="bg-white rounded-t-[24px] px-5 pt-5 pb-4 shadow-2xl">
              <div className="flex items-start justify-between mb-1.5">
                <h2 className="text-[16px] font-extrabold text-[#14191A]">
                  Punya kode referral/promo?
                </h2>
                <button
                  type="button"
                  onClick={() => goToStep('05_isi_nama_panggilan')}
                  className="p-1 rounded-full hover:bg-gray-100 text-[#14191A] cursor-pointer"
                  aria-label="Tutup"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[11px] text-[#6B7280] leading-relaxed mb-4">
                Masukin kode yang kamu punya. Kalau tidak punya, kamu bisa lanjut tanpa kode.
              </p>

              <div className="space-y-3">
                <div>
                  <div className="rounded-xl border border-gray-300 focus-within:border-[#0EA5A0] px-3.5 py-2">
                    <label className="block text-[10px] text-[#6B7280]">Kode referral/promo</label>
                    <input
                      type="text"
                      maxLength={20}
                      value={data.referralCode}
                      onChange={(e) => updateData({ referralCode: e.target.value })}
                      placeholder="wondr2025"
                      className="w-full text-[13px] font-semibold text-[#14191A] outline-none"
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-[#6B7280] mt-1 px-1">
                    <span>Contoh: wondr2025</span>
                    <span>{data.referralCode.length}/20</span>
                  </div>
                </div>

                <div>
                  <div className="rounded-xl border border-gray-300 focus-within:border-[#0EA5A0] px-3 py-2 flex items-center gap-2">
                    <span className="text-[12px] font-semibold text-[#14191A] flex items-center gap-1 shrink-0 border-r border-gray-200 pr-2">
                      🇮🇩 +62 <ChevronDown className="w-3 h-3 text-gray-500" />
                    </span>
                    <input
                      type="tel"
                      value={data.referralPhone}
                      onChange={(e) => updateData({ referralPhone: e.target.value.replace(/\D/g, '') })}
                      placeholder="Nomor HP pemberi referral"
                      className="w-full text-[12.5px] text-[#14191A] outline-none"
                    />
                  </div>
                  <p className="text-[10px] text-[#6B7280] mt-1 px-1">
                    Pastiin nomor HP-nya milik pemberi kode.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => updateData({ referralCode: '', referralPhone: '' })}
                    className="py-2.5 rounded-full border border-gray-300 text-[12.5px] font-bold text-[#14191A] hover:bg-gray-50 cursor-pointer"
                  >
                    Hapus Semua
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!data.referralCode) updateData({ referralCode: 'wondr2025' });
                      goToStep('05_isi_nama_panggilan');
                    }}
                    className={`py-2.5 rounded-full text-[12.5px] font-bold transition cursor-pointer ${
                      data.referralCode
                        ? 'bg-[#71DBD4] text-[#14191A]'
                        : 'bg-[#ECEFF2] hover:bg-[#71DBD4] text-[#6B7280] hover:text-[#14191A]'
                    } ${showHints ? 'satpam-hint-ring' : ''}`}
                  >
                    Pakai Kode
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 07 — ISI NOMOR HP
  // =========================================================================
  if (stepId === '07_isi_nomor_hp') {
    const activeCountry =
      COUNTRY_CODES.find((c) => c.code === data.countryCode) || COUNTRY_CODES[0];
    return (
      <div className="flex-1 flex flex-col bg-white justify-between overflow-hidden relative">
        <div>
          <TopBackBar onBack={() => goToStep('05_isi_nama_panggilan')} />
          <div className="px-5 pt-1">
            <h1 className="text-[20px] font-extrabold text-[#14191A] tracking-tight">
              Isi nomor HP kamu
            </h1>
            <p className="text-[11.5px] text-[#6B7280] leading-relaxed mt-1 mb-5">
              Pakai nomor yang aktif di HP ini. Kalau kamu nasabah BNI, pakai nomor yang udah
              terdaftar di BNI ya.
            </p>

            <div className="relative">
              <div className="rounded-xl border border-[#0EA5A0] bg-white px-3 py-2 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowCountryMenu((v) => !v)}
                  className="flex items-center gap-1 pr-2.5 border-r border-gray-200 text-[13px] font-bold text-[#14191A] shrink-0 cursor-pointer"
                >
                  <span>{activeCountry.flag}</span>
                  <span>{activeCountry.code}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                </button>
                <div className="flex-1 min-w-0">
                  <span className="block text-[9.5px] text-[#6B7280]">Nomor HP</span>
                  <input
                    type="tel"
                    value={data.phoneNumber}
                    onChange={(e) =>
                      updateData({ phoneNumber: e.target.value.replace(/\D/g, '').slice(0, 14) })
                    }
                    placeholder="812345678"
                    className="w-full text-[14px] font-semibold text-[#14191A] outline-none bg-transparent"
                  />
                </div>
                {data.phoneNumber && (
                  <button
                    type="button"
                    onClick={() => updateData({ phoneNumber: '' })}
                    className="w-5 h-5 rounded-full border border-gray-400 flex items-center justify-center text-gray-500 hover:text-gray-800 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {showCountryMenu && (
                <div className="absolute left-0 top-14 z-20 w-56 bg-white rounded-xl border border-gray-200 shadow-xl py-1 max-h-48 overflow-y-auto">
                  {COUNTRY_CODES.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => {
                        updateData({ countryCode: c.code });
                        setShowCountryMenu(false);
                      }}
                      className="w-full px-3 py-2 text-left text-[12px] hover:bg-teal-50 flex items-center justify-between cursor-pointer"
                    >
                      <span>
                        {c.flag} {c.name}
                      </span>
                      <span className="font-bold text-gray-600">{c.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[#0EA5A0] font-semibold">
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span>Bisa menggunakan nomor luar negeri juga</span>
            </div>
          </div>
        </div>

        <div>
          <div className="px-5 pb-3">
            <PrimaryCta
              label="Lanjut"
              disabled={data.phoneNumber.length < 8}
              onClick={() => goToStep('08_pilih_metode_otp')}
              hint={showHints}
            />
          </div>
          <NumericPad
            onDigit={(d) =>
              updateData({ phoneNumber: (data.phoneNumber + d).slice(0, 14) })
            }
            onBackspace={() =>
              updateData({ phoneNumber: data.phoneNumber.slice(0, -1) })
            }
          />
        </div>
      </div>
    );
  }

  // =========================================================================
  // 08 — PILIH METODE OTP
  // =========================================================================
  if (stepId === '08_pilih_metode_otp') {
    const fullPhone = `${data.countryCode}${data.phoneNumber || '812345678'}`;
    return (
      <div className="flex-1 flex flex-col bg-white">
        <TopBackBar onBack={() => goToStep('07_isi_nomor_hp')} />
        <div className="px-5 pt-1">
          <div className="flex items-center gap-1.5">
            <h1 className="text-[20px] font-extrabold text-[#14191A]">Pilih metode OTP</h1>
            <Info className="w-4 h-4 text-[#F58220]" />
          </div>
          <p className="text-[11.5px] text-[#6B7280] leading-relaxed mt-1.5 mb-6">
            Kode akan dikirim ke <span className="font-semibold text-[#14191A]">{fullPhone}</span>.
            Pengiriman SMS akan dikenakan biaya pulsa
          </p>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => {
                updateData({ otpMethod: 'SMS' });
                goToStep('09_masukkan_kode_otp');
              }}
              className={`w-full px-4 py-3.5 rounded-2xl border border-gray-200 hover:border-[#0EA5A0] hover:bg-teal-50/30 flex items-center justify-between transition cursor-pointer ${
                showHints ? 'satpam-hint-ring' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-[#F58220]">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-[13.5px] font-bold text-[#14191A]">SMS</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#22C55E] text-white text-[10px] font-bold">
                  Pilihan wondr
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-500" />
            </button>

            <button
              type="button"
              onClick={() => {
                updateData({ otpMethod: 'WhatsApp' });
                goToStep('09_masukkan_kode_otp');
              }}
              className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 hover:border-[#0EA5A0] hover:bg-teal-50/30 flex items-center justify-between transition cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-[#F58220]">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <span className="text-[13.5px] font-bold text-[#14191A]">Whatsapp</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 09 — MASUKKAN KODE OTP
  // =========================================================================
  if (stepId === '09_masukkan_kode_otp') {
    const digits = (data.otpCode || '').padEnd(6, ' ').split('').slice(0, 6);
    const maskedPhone = `${data.countryCode}8*****${(data.phoneNumber || '8123456789').slice(-4)}`;

    const handleOtpChange = (nextOtp: string) => {
      const cleaned = nextOtp.slice(0, 6);
      updateData({ otpCode: cleaned });
      if (cleaned.length === 6) {
        setTimeout(() => goToStep('10_verifikasi_identitas_ektp_ikd'), 320);
      }
    };

    return (
      <div className="flex-1 flex flex-col bg-white justify-between overflow-hidden">
        <div>
          <TopBackBar onBack={() => goToStep('08_pilih_metode_otp')} />
          <div className="px-5 pt-1">
            <h1 className="text-[20px] font-extrabold text-[#14191A] leading-snug">
              Cek {data.otpMethod} kamu ya!
            </h1>
            <p className="text-[11.5px] text-[#6B7280] mt-1">
              Masukin kode 6 digit yang dikirim ke {maskedPhone}.
            </p>

            {/* 6 OTP Underlines */}
            <div className="grid grid-cols-6 gap-2.5 mt-7 mb-5 px-1">
              {digits.map((ch, idx) => (
                <div
                  key={idx}
                  className={`h-11 border-b-2 flex items-center justify-center text-[22px] font-bold text-[#14191A] transition ${
                    ch.trim() ? 'border-[#0EA5A0]' : 'border-[#71DBD4]/60'
                  }`}
                >
                  {ch.trim()}
                </div>
              ))}
            </div>

            <div className="text-center space-y-1">
              <p className="text-[11px] text-[#6B7280]">Kirim ulang kode (1 dari 3)</p>
              <p className="text-[11.5px]">
                <button
                  type="button"
                  onClick={() => {
                    updateData({ otpMethod: 'SMS', otpCode: '' });
                    showTempToast('Kode OTP baru dikirim via SMS');
                  }}
                  className="font-bold text-[#F58220] cursor-pointer"
                >
                  SMS
                </button>
                <span className="text-[#6B7280]"> atau </span>
                <button
                  type="button"
                  onClick={() => {
                    updateData({ otpMethod: 'WhatsApp', otpCode: '' });
                    showTempToast('Kode OTP baru dikirim via WhatsApp');
                  }}
                  className="font-bold text-[#F58220] cursor-pointer"
                >
                  Whatsapp
                </button>
              </p>
            </div>

            {data.otpCode.length === 6 && !isExportMode && (
              <div className="mt-5">
                <PrimaryCta
                  label="Verifikasi OTP"
                  onClick={() => goToStep('10_verifikasi_identitas_ektp_ikd')}
                  hint={showHints}
                />
              </div>
            )}
          </div>
        </div>

        <NumericPad
          suggestion="384646"
          hintSuggestion={showHints && data.otpCode.length < 6}
          onSuggestionClick={() => handleOtpChange('384646')}
          onDigit={(d) => {
            const base = data.otpCode.length >= 6 ? '' : data.otpCode;
            handleOtpChange(base + d);
          }}
          onBackspace={() => updateData({ otpCode: data.otpCode.slice(0, -1) })}
        />

        {toastMsg && (
          <div className="absolute top-12 left-4 right-4 bg-[#14191A] text-white text-[11.5px] font-medium px-3.5 py-2.5 rounded-xl shadow-lg text-center z-30">
            {toastMsg}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 10 — VERIFIKASI IDENTITAS (e-KTP / IKD)
  // =========================================================================
  if (stepId === '10_verifikasi_identitas_ektp_ikd') {
    return (
      <div className="flex-1 flex flex-col bg-white justify-between relative overflow-hidden">
        <div>
          <TopBackBar onBack={() => goToStep('09_masukkan_kode_otp')} />
          <div className="px-5 pt-1">
            <h1 className="text-[20px] font-extrabold text-[#14191A]">Verifikasi e-KTP</h1>
            <p className="text-[12px] text-[#6B7280] mt-1">
              Biar kita lebih kenal, fotoin e-KTP kamu ya!
            </p>

            <div className="my-6">
              <EKtpHandIllustration />
            </div>

            <div className="rounded-2xl border border-[#CBD5E1] bg-white p-3.5 space-y-3">
              <div className="flex items-start gap-2.5">
                <Sun className="w-4 h-4 text-[#0EA5A0] shrink-0 mt-0.5" />
                <span className="text-[11.5px] text-[#374151] leading-snug">
                  Pastiin kamu ada di tempat terang
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#0EA5A0] shrink-0 mt-0.5" />
                <span className="text-[11.5px] text-[#374151] leading-snug">
                  Pastiin fisik e-KTP baik: gak lecek atau rusak dan tulisan bisa dibaca jelas
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-5 pb-3 pt-2 space-y-2.5">
          <PrimaryCta
            label="Lanjut"
            onClick={() => goToStep('11_ambil_foto_ektp')}
            hint={showHints}
          />
          <button
            type="button"
            onClick={() => setShowIkdModal(true)}
            className="w-full py-3 px-4 rounded-full border border-gray-300 hover:bg-gray-50 text-[12.5px] font-bold text-[#14191A] transition cursor-pointer"
          >
            Pakai Identitas Kependudukan Digital
          </button>
        </div>

        {showIkdModal && (
          <div className="absolute inset-0 bg-black/45 flex items-end z-30">
            <div className="w-full bg-white rounded-t-[24px] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-[15px] font-extrabold text-[#14191A]">
                  Verifikasi via IKD (KTP Digital)
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIkdModal(false)}
                  className="p-1 text-gray-500 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[11.5px] text-[#4B5563] leading-relaxed">
                Alternatif jika e-KTP fisik tertinggal/buram. Nasabah akan diarahkan ke aplikasi{' '}
                <strong>Identitas Kependudukan Digital (Dukcapil)</strong> untuk menyetujui berbagi
                data KTP secara otomatis ke wondr by BNI.
              </p>
              <PrimaryCta
                label="Lanjut Simulasi Data e-KTP"
                onClick={() => {
                  setShowIkdModal(false);
                  goToStep('12_verifikasi_data_ektp');
                }}
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 11 — AMBIL FOTO e-KTP (KAMERA)
  // =========================================================================
  if (stepId === '11_ambil_foto_ektp') {
    const handleCapture = () => {
      setKtpFlash(true);
      updateData({ ktpCaptured: true });
      setTimeout(() => {
        setKtpFlash(false);
        goToStep('12_verifikasi_data_ektp');
      }, 450);
    };

    return (
      <div className="flex-1 flex flex-col bg-[#221F1D] text-white justify-between relative overflow-hidden">
        <TopBackBar onBack={() => goToStep('10_verifikasi_identitas_ektp_ikd')} dark />

        <div className="px-5 text-center -mt-2">
          <h1 className="text-[19px] font-extrabold tracking-tight">Ambil foto e-KTP</h1>
          <p className="text-[11.5px] text-white/75 mt-1">
            Posisiin e-KTP sesuai area panduan
          </p>
        </div>

        {/* Camera viewfinder with KTP inside guide */}
        <div className="px-5 my-auto relative">
          <div className="relative rounded-2xl p-1.5 border-2 border-[#71DBD4] shadow-[0_0_0_999px_rgba(0,0,0,0.35)] overflow-hidden">
            <EKtpCardSvg
              nik={data.nik}
              name={data.fullName}
              birthPlace={data.birthPlace}
              birthDate={`${data.birthDay}-${data.birthMonth}-${data.birthYear}`}
              gender={data.gender}
              religion={data.religion}
              maritalStatus={data.maritalStatus}
            />
            {/* Animated scan beam */}
            {!isExportMode && (
              <div className="scan-line-anim absolute left-2 right-2 top-3 h-[2.5px] bg-gradient-to-r from-transparent via-[#71DBD4] to-transparent shadow-[0_0_12px_#71DBD4]" />
            )}
          </div>
          <p className="text-center text-[10.5px] text-white/65 mt-3">
            Pastikan seluruh sisi e-KTP berada dalam garis hijau
          </p>
        </div>

        <div className="px-5 pb-4 pt-2 z-10">
          <PrimaryCta label="Ambil Foto" onClick={handleCapture} hint={showHints} />
        </div>

        {ktpFlash && <div className="absolute inset-0 bg-white/80 z-30 transition-opacity" />}
      </div>
    );
  }

  // =========================================================================
  // 12 — VERIFIKASI DATA e-KTP (HASIL SCAN)
  // =========================================================================
  if (stepId === '12_verifikasi_data_ektp') {
    return (
      <div className="flex-1 flex flex-col bg-white overflow-hidden">
        <TopBackBar onBack={() => goToStep('11_ambil_foto_ektp')} />
        <div className="flex-1 overflow-y-auto phone-scroll px-5 pb-4">
          <p className="text-[11.5px] text-[#4B5563] leading-relaxed mb-3">
            Pastiin foto e-KTP kamu udah jelas dan NIK, nama lengkap, serta tanggal lahir kamu udah
            sesuai.
          </p>

          {/* Captured e-KTP preview */}
          <div className="relative rounded-2xl bg-[#6B4E37] p-2 mb-4">
            <EKtpCardSvg
              compact
              nik={data.nik}
              name={data.fullName}
              birthPlace={data.birthPlace}
              birthDate={`${data.birthDay}-${data.birthMonth}-${data.birthYear}`}
              gender={data.gender}
              religion={data.religion}
              maritalStatus={data.maritalStatus}
            />
            <button
              type="button"
              onClick={() => goToStep('11_ambil_foto_ektp')}
              title="Foto ulang e-KTP"
              className="absolute right-3.5 bottom-3.5 w-8 h-8 rounded-full bg-[#14191A]/80 text-white flex items-center justify-center hover:bg-black cursor-pointer"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3.5">
            <div>
              <label className="block text-[11px] font-bold text-[#14191A] mb-1">NIK</label>
              <div className="rounded-xl border border-[#0EA5A0] px-3.5 py-2.5 flex items-center justify-between">
                <input
                  type="text"
                  value={data.nik}
                  onChange={(e) =>
                    updateData({ nik: e.target.value.replace(/\D/g, '').slice(0, 16) })
                  }
                  className="w-full text-[13.5px] font-semibold text-[#14191A] outline-none"
                />
                {data.nik && (
                  <button
                    type="button"
                    onClick={() => updateData({ nik: '' })}
                    className="w-5 h-5 rounded-full border border-gray-400 flex items-center justify-center text-gray-500 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#14191A] mb-1">
                Nama lengkap sesuai KTP
              </label>
              <div className="rounded-xl border border-gray-300 focus-within:border-[#0EA5A0] px-3.5 py-2.5">
                <input
                  type="text"
                  value={data.fullName}
                  onChange={(e) => updateData({ fullName: e.target.value })}
                  className="w-full text-[13.5px] font-semibold text-[#14191A] outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#14191A] mb-1">
                Tanggal lahir
              </label>
              <div className="grid grid-cols-3 rounded-xl border border-gray-300 divide-x divide-gray-200 overflow-hidden">
                <div className="px-3 py-2">
                  <span className="block text-[9.5px] text-gray-500">Tanggal</span>
                  <input
                    type="text"
                    value={data.birthDay}
                    onChange={(e) => updateData({ birthDay: e.target.value.slice(0, 2) })}
                    className="w-full text-[13.5px] font-bold text-[#14191A] outline-none"
                  />
                </div>
                <div className="px-3 py-2">
                  <span className="block text-[9.5px] text-gray-500">Bulan</span>
                  <input
                    type="text"
                    value={data.birthMonth}
                    onChange={(e) => updateData({ birthMonth: e.target.value.slice(0, 2) })}
                    className="w-full text-[13.5px] font-bold text-[#14191A] outline-none"
                  />
                </div>
                <div className="px-3 py-2">
                  <span className="block text-[9.5px] text-gray-500">Tahun</span>
                  <input
                    type="text"
                    value={data.birthYear}
                    onChange={(e) => updateData({ birthYear: e.target.value.slice(0, 4) })}
                    className="w-full text-[13.5px] font-bold text-[#14191A] outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-5 pt-2 pb-3 bg-white border-t border-gray-100 shrink-0">
          <PrimaryCta
            label="Lanjut"
            onClick={() => goToStep('13_verifikasi_wajah_panduan')}
            hint={showHints}
          />
        </div>
      </div>
    );
  }

  // =========================================================================
  // 13 — VERIFIKASI WAJAH (PANDUAN)
  // =========================================================================
  if (stepId === '13_verifikasi_wajah_panduan') {
    return (
      <div className="flex-1 flex flex-col bg-white justify-between">
        <div>
          <TopBackBar onBack={() => goToStep('12_verifikasi_data_ektp')} />
          <div className="px-5 pt-1">
            <h1 className="text-[20px] font-extrabold text-[#14191A]">Verifikasi wajah</h1>
            <p className="text-[12px] text-[#6B7280] mt-1 mb-5">
              Kami ingin kenal kamu lebih jauh.
            </p>

            <FaceGuideIllustration />

            <div className="mt-5 rounded-2xl border border-[#CBD5E1] p-3.5 space-y-3">
              <div className="flex items-start gap-2.5">
                <Sun className="w-4 h-4 text-[#0EA5A0] shrink-0 mt-0.5" />
                <span className="text-[11.5px] text-[#374151]">
                  Pastiin kamu ada di tempat terang
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#0EA5A0] shrink-0 mt-0.5" />
                <span className="text-[11.5px] text-[#374151] leading-snug">
                  Lepas aksesori yang dipakai di muka seperti masker, topi, atau kacamata
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#0EA5A0] shrink-0 mt-0.5" />
                <span className="text-[11.5px] text-[#374151]">
                  Ikutin panduan yang ada di layar ya!
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-5 pb-3 pt-2">
          <PrimaryCta
            label="Lanjut"
            onClick={() => goToStep('14_verifikasi_wajah_kamera')}
            hint={showHints}
          />
        </div>
      </div>
    );
  }

  // =========================================================================
  // 14 — VERIFIKASI WAJAH (KAMERA LIVENESS)
  // =========================================================================
  if (stepId === '14_verifikasi_wajah_kamera') {
    const startLiveness = () => {
      if (facePhase !== 'idle') return;
      setFacePhase('blinking');
      setTimeout(() => setFacePhase('loading'), 700);
      setTimeout(() => {
        setFacePhase('done');
        updateData({ faceVerified: true });
      }, 1500);
      setTimeout(() => {
        goToStep('15_buat_password_login');
      }, 2100);
    };

    const progressDashOffset =
      facePhase === 'idle' ? 140 : facePhase === 'blinking' ? 40 : 0;

    return (
      <div className="flex-1 flex flex-col bg-[#222426] text-white justify-between relative overflow-hidden">
        <TopBackBar onBack={() => goToStep('13_verifikasi_wajah_panduan')} dark />

        <div className="text-center px-5 -mt-1">
          <h1 className="text-[18px] font-extrabold">Verifikasi wajah</h1>
          <p className="text-[12px] text-[#71DBD4] font-semibold mt-1">
            {facePhase === 'idle' && 'Kedipin matamu'}
            {facePhase === 'blinking' && 'Bagus! Tahan posisi wajah...'}
            {facePhase === 'loading' && 'Memverifikasi biometrik...'}
            {facePhase === 'done' && 'Verifikasi wajah berhasil!'}
          </p>
        </div>

        {/* Circular Face Frame + Progress Ring */}
        <div className="my-auto flex items-center justify-center relative">
          <div className="relative w-[228px] h-[228px] flex items-center justify-center">
            <div className="w-[206px] h-[206px] rounded-full overflow-hidden shadow-2xl">
              <FaceCameraPortrait blinking={facePhase === 'blinking'} />
            </div>

            {/* Teal Progress Ring */}
            <svg
              className="absolute inset-0 w-full h-full -rotate-90"
              viewBox="0 0 228 228"
            >
              <circle
                cx="114"
                cy="114"
                r="107"
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="7"
              />
              <circle
                cx="114"
                cy="114"
                r="107"
                fill="none"
                stroke="#71DBD4"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="672"
                strokeDashoffset={progressDashOffset}
                className="transition-all duration-700"
              />
            </svg>

            {/* Wondr spinner overlay when verifying */}
            {facePhase === 'loading' && (
              <div className="absolute inset-0 rounded-full bg-black/55 flex flex-col items-center justify-center">
                <div className="w-11 h-11 rounded-full border-4 border-[#9B8AFB] border-t-[#71DBD4] animate-spin" />
                <div className="w-7 h-1.5 rounded-full bg-[#71DBD4] mt-2" />
              </div>
            )}

            {facePhase === 'done' && (
              <div className="absolute inset-0 rounded-full bg-[#0EA5A0]/80 flex items-center justify-center">
                <Check className="w-16 h-16 text-white" strokeWidth={3} />
              </div>
            )}
          </div>
        </div>

        <div className="px-5 pb-4 pt-2">
          <PrimaryCta
            label={
              facePhase === 'idle'
                ? 'Simulasikan Kedip & Verifikasi'
                : facePhase === 'done'
                ? 'Berhasil — Lanjut...'
                : 'Memproses...'
            }
            disabled={facePhase !== 'idle'}
            onClick={startLiveness}
            hint={showHints && facePhase === 'idle'}
          />
        </div>
      </div>
    );
  }

  // =========================================================================
  // 15 — BUAT PASSWORD LOGIN
  // =========================================================================
  if (stepId === '15_buat_password_login') {
    const pw = data.password;
    const ruleLength = pw.length >= 8 && pw.length <= 12;
    const ruleNumber = /\d/.test(pw);
    const ruleCase = /[a-z]/.test(pw) && /[A-Z]/.test(pw);
    const ruleSpecial = /[!#$%&*/=?^_`{|}~.@]/.test(pw);
    const allValid =
      ruleLength && ruleNumber && ruleCase && ruleSpecial && pw === data.confirmPassword;

    const rules = [
      { ok: ruleLength, label: '8–12 karakter' },
      { ok: ruleNumber, label: 'Angka' },
      { ok: ruleCase, label: 'Huruf besar dan kecil' },
      {
        ok: ruleSpecial,
        label: 'Karakter spesial (termasuk ! # $ % & * / = ? ^ _ ` { | } ~ . @)',
      },
    ];

    return (
      <div className="flex-1 flex flex-col bg-white justify-between overflow-hidden">
        <div className="overflow-y-auto phone-scroll">
          <TopBackBar onBack={() => goToStep('14_verifikasi_wajah_kamera')} />
          <div className="px-5 pt-1 pb-4">
            <h1 className="text-[20px] font-extrabold text-[#14191A]">Buat password login</h1>
            <p className="text-[11.5px] text-[#6B7280] mt-1 mb-5">
              Password akan dipakai untuk masuk ke wondr.
            </p>

            {/* Password input */}
            <div className="rounded-xl border border-[#0EA5A0] px-3.5 py-2 flex items-center gap-2">
              <div className="flex-1">
                <label className="block text-[9.5px] text-[#6B7280]">Password</label>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={data.password}
                  onChange={(e) => updateData({ password: e.target.value })}
                  className="w-full text-[14px] font-bold tracking-wider text-[#14191A] outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="text-gray-500 hover:text-gray-800 cursor-pointer"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* 4 live rule checks */}
            <div className="mt-3 space-y-1.5 px-0.5">
              {rules.map((r) => (
                <div key={r.label} className="flex items-start gap-2">
                  <div
                    className={`mt-0.5 w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 transition ${
                      r.ok
                        ? 'bg-[#45D0C8] text-white'
                        : 'border border-gray-300 bg-white'
                    }`}
                  >
                    {r.ok && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                  </div>
                  <span
                    className={`text-[10.5px] leading-tight ${
                      r.ok ? 'text-[#14191A] font-medium' : 'text-[#6B7280]'
                    }`}
                  >
                    {r.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Confirm password */}
            <div className="mt-4 rounded-xl border border-gray-300 focus-within:border-[#0EA5A0] px-3.5 py-2 flex items-center gap-2">
              <div className="flex-1">
                <label className="block text-[9.5px] text-[#6B7280]">Konfirmasi password</label>
                <input
                  type={showConfirmPass ? 'text' : 'password'}
                  value={data.confirmPassword}
                  onChange={(e) => updateData({ confirmPassword: e.target.value })}
                  className="w-full text-[14px] font-bold tracking-wider text-[#14191A] outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowConfirmPass((v) => !v)}
                className="text-gray-500 hover:text-gray-800 cursor-pointer"
              >
                {showConfirmPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {data.confirmPassword && data.confirmPassword !== data.password && (
              <p className="text-[10.5px] text-red-500 mt-1 px-1">
                Konfirmasi password belum sama.
              </p>
            )}
          </div>
        </div>

        <div className="px-5 pb-3 pt-2 border-t border-gray-100">
          <PrimaryCta
            label="Lanjut"
            disabled={!allValid}
            onClick={() => goToStep('16_buat_pin_wondr')}
            hint={showHints && allValid}
          />
        </div>
      </div>
    );
  }

  // =========================================================================
  // 16 — BUAT PIN WONDR 6 DIGIT
  // =========================================================================
  if (stepId === '16_buat_pin_wondr') {
    const pin = data.wondrPin;
    const handlePinDigit = (d: string) => {
      if (pin.length >= 6) return;
      const next = pin + d;
      updateData({ wondrPin: next });
      if (next.length === 6) {
        setTimeout(() => goToStep('17_isi_alamat_email'), 320);
      }
    };

    return (
      <div className="flex-1 flex flex-col bg-white justify-between overflow-hidden">
        <div>
          <TopBackBar onBack={() => goToStep('15_buat_password_login')} />
          <div className="px-5 pt-1">
            <div className="flex items-center gap-1.5">
              <h1 className="text-[19px] font-extrabold text-[#14191A]">
                Buat PIN wondr 6 digit
              </h1>
              <Info className="w-4 h-4 text-[#F58220]" />
            </div>
            <p className="text-[11.5px] text-[#6B7280] mt-1">
              PIN akan dipakai untuk setiap transaksi di wondr.
            </p>

            {/* 6 PIN dots */}
            <div className="flex items-center justify-center gap-3.5 mt-8 mb-5">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`w-3.5 h-3.5 rounded-full border-2 transition-all ${
                    i < pin.length
                      ? 'bg-[#14191A] border-[#14191A] scale-110'
                      : 'border-gray-400 bg-white'
                  }`}
                />
              ))}
            </div>

            {!isExportMode && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    updateData({ wondrPin: '258046' });
                    setTimeout(() => goToStep('17_isi_alamat_email'), 350);
                  }}
                  className={`text-[11px] font-bold text-[#0EA5A0] bg-teal-50 hover:bg-teal-100 px-3.5 py-1.5 rounded-full cursor-pointer transition ${
                    showHints ? 'satpam-hint-ring' : ''
                  }`}
                >
                  Simulasi Isi 6 Digit PIN →
                </button>
              </div>
            )}
          </div>
        </div>

        <NumericPad
          style="circle"
          onDigit={handlePinDigit}
          onBackspace={() => updateData({ wondrPin: pin.slice(0, -1) })}
        />
      </div>
    );
  }

  // =========================================================================
  // 17 — ISI ALAMAT EMAIL
  // =========================================================================
  if (stepId === '17_isi_alamat_email') {
    const validEmail = /\S+@\S+\.\S+/.test(data.email);
    return (
      <div className="flex-1 flex flex-col bg-white justify-between overflow-hidden">
        <div>
          <TopBackBar onBack={() => goToStep('16_buat_pin_wondr')} />
          <div className="px-5 pt-1">
            <h1 className="text-[20px] font-extrabold text-[#14191A]">Isi alamat email kamu</h1>
            <p className="text-[11.5px] text-[#6B7280] leading-relaxed mt-1 mb-5">
              Email akan dipakai untuk notifikasi transaksi dan informasi penting lainnya.
            </p>

            <div className="rounded-xl border border-[#0EA5A0] px-3.5 py-2.5 flex items-center gap-2">
              <div className="flex-1 min-w-0">
                <label className="block text-[9.5px] text-[#6B7280]">Alamat email</label>
                <input
                  type="email"
                  value={data.email}
                  onChange={(e) => updateData({ email: e.target.value })}
                  placeholder="nama@gmail.com"
                  className="w-full text-[13.5px] font-semibold text-[#14191A] outline-none"
                />
              </div>
              {data.email && (
                <button
                  type="button"
                  onClick={() => updateData({ email: '' })}
                  className="w-5 h-5 rounded-full border border-gray-400 flex items-center justify-center text-gray-500 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="px-5 pb-4 pt-2">
          <PrimaryCta
            label="Lanjut"
            disabled={!validEmail}
            onClick={() => goToStep('18_pilih_tabungan_multicurrency')}
            hint={showHints && validEmail}
          />
        </div>
      </div>
    );
  }

  // =========================================================================
  // 18 / 19 / 20 — PILIH JENIS TABUNGAN (3 PRODUK BNI)
  // =========================================================================
  if (
    stepId === '18_pilih_tabungan_multicurrency' ||
    stepId === '19_pilih_tabungan_taplus_bisnis' ||
    stepId === '20_pilih_tabungan_taplus'
  ) {
    const currentIdx =
      stepId === '18_pilih_tabungan_multicurrency'
        ? 0
        : stepId === '19_pilih_tabungan_taplus_bisnis'
        ? 1
        : 2;
    const prod = SAVINGS_PRODUCTS[currentIdx];

    const switchProduct = (idx: number) => {
      const target = SAVINGS_PRODUCTS[idx];
      updateData({ selectedProduct: target.id });
      goToStep(target.stepId);
    };

    return (
      <div className="flex-1 flex flex-col bg-white overflow-hidden">
        {/* Colored Top Illustration Banner */}
        <div className={`bg-gradient-to-b ${prod.headerBg} px-5 pt-1 pb-2 relative shrink-0`}>
          <div className="flex items-center justify-between mb-1">
            <button
              type="button"
              onClick={() => goToStep('17_isi_alamat_email')}
              className="w-7 h-7 rounded-full bg-white/70 flex items-center justify-center text-[#14191A] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => switchProduct(currentIdx - 1)}
                className="w-7 h-7 rounded-full bg-white/80 disabled:opacity-35 flex items-center justify-center text-[#14191A] cursor-pointer"
                title="Produk sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={currentIdx === 2}
                onClick={() => switchProduct(currentIdx + 1)}
                className="w-7 h-7 rounded-full bg-white/80 disabled:opacity-35 flex items-center justify-center text-[#14191A] cursor-pointer"
                title="Produk berikutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <h1 className="text-[19px] font-extrabold text-[#14191A] leading-tight">
            Pilih jenis tabungan
          </h1>
          <p className="text-[11px] text-[#374151] mt-0.5 leading-snug">
            Jenis tabungan yang paling pas itu yang bisa dukung kebutuhan kamu.
          </p>

          <div className="mt-1">
            {prod.id === 'multicurrency' && <SavingsMulticurrencyArt />}
            {prod.id === 'taplus-bisnis' && <SavingsTaplusBisnisArt />}
            {prod.id === 'taplus' && <SavingsTaplusArt />}
          </div>
        </div>

        {/* Product Detail Card */}
        <div className="flex-1 overflow-y-auto phone-scroll px-4 -mt-2 pb-1.5 relative z-10">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-3.5">
              <h2 className="text-[14.5px] font-extrabold text-[#14191A]">{prod.cardHeadline}</h2>
              <p className="text-[10.5px] text-[#6B7280] mt-0.5 leading-snug">
                {prod.cardSubtitle}
              </p>

              <div className="mt-2.5 space-y-2 pb-2.5 border-b border-dashed border-gray-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-orange-50 flex items-center justify-center text-[#F58220] text-[11px] font-extrabold">
                    Rp
                  </div>
                  <div>
                    <span className="block text-[9px] text-gray-500 leading-none">Saldo minimum</span>
                    <span className="text-[12px] font-extrabold text-[#14191A]">
                      {prod.minBalance}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-sky-50 flex items-center justify-center text-sky-600">
                    <CreditCard className="w-3 h-3" />
                  </div>
                  <div>
                    <span className="block text-[9px] text-gray-500 leading-none">Biaya admin</span>
                    <span className="text-[12px] font-extrabold text-[#14191A]">
                      {prod.adminFee}
                    </span>
                  </div>
                </div>
              </div>

              {/* Feature icons grid */}
              <div
                className={`grid ${
                  prod.features.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
                } gap-1.5 pt-2.5 text-center`}
              >
                {prod.features.map((f, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full bg-[#F3F4F6] flex items-center justify-center mb-1 text-[#F58220]">
                      {f.icon === 'card' && <CreditCard className="w-3 h-3" />}
                      {f.icon === 'exchange' && <RefreshCw className="w-3 h-3 text-violet-600" />}
                      {f.icon === 'currency' && <Sparkles className="w-3 h-3 text-emerald-600" />}
                      {f.icon === 'qris' && <ShieldCheck className="w-3 h-3 text-violet-600" />}
                      {f.icon === 'loan' && <Tag className="w-3 h-3 text-emerald-600" />}
                      {f.icon === 'ebanking' && <Sparkles className="w-3 h-3 text-violet-600" />}
                    </div>
                    <p className="text-[8.8px] leading-tight text-[#4B5563]">{f.label}</p>
                  </div>
                ))}
              </div>

              <div className="text-center mt-2">
                <span className="text-[10px] font-bold text-[#F58220] underline underline-offset-2">
                  Selengkapnya
                </span>
              </div>
            </div>

            {prod.recommended && (
              <div className="bg-[#D8F05C] py-1 text-center text-[10.5px] font-extrabold text-[#14191A]">
                Pilihan wondr
              </div>
            )}
          </div>

          {/* Product Carousel Dots + Quick Switcher */}
          <div className="flex items-center justify-center gap-2 mt-2">
            {SAVINGS_PRODUCTS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => switchProduct(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === currentIdx ? 'w-5 bg-[#14191A]' : 'w-1.5 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={p.name}
              />
            ))}
          </div>

          {/* Terms checkbox */}
          <label className="flex items-start gap-2 mt-2 px-1 cursor-pointer select-none">
            <button
              type="button"
              role="checkbox"
              aria-checked={data.productTermsChecked}
              onClick={() => updateData({ productTermsChecked: !data.productTermsChecked })}
              className={`mt-0.5 w-4 h-4 rounded-[4px] border shrink-0 flex items-center justify-center cursor-pointer ${
                data.productTermsChecked
                  ? 'bg-[#14191A] border-[#14191A] text-white'
                  : 'bg-white border-gray-400'
              }`}
            >
              {data.productTermsChecked && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
            </button>
            <span className="text-[10px] leading-snug text-[#4B5563]">
              Dengan klik tombol lanjut, saya menyetujui{' '}
              <span className="font-bold text-[#F58220] underline">Syarat dan Ketentuan</span>{' '}
              produk yang saya pilih.
            </span>
          </label>
        </div>

        <div className="px-5 pt-2 pb-3 bg-white border-t border-gray-100 shrink-0">
          <PrimaryCta
            label={prod.ctaLabel}
            disabled={!data.productTermsChecked}
            onClick={() => {
              updateData({ selectedProduct: prod.id });
              goToStep('21_isi_data_personal');
            }}
            hint={showHints && data.productTermsChecked}
          />
        </div>
      </div>
    );
  }

  // =========================================================================
  // 21 — ISI DATA PERSONAL
  // =========================================================================
  if (stepId === '21_isi_data_personal') {
    return (
      <div className="flex-1 flex flex-col bg-white overflow-hidden">
        <TopBackBar onBack={() => goToStep(activeProduct.stepId)} />
        <div className="flex-1 overflow-y-auto phone-scroll px-5 pb-4">
          <h1 className="text-[19px] font-extrabold text-[#14191A]">Isi data personal kamu</h1>
          <p className="text-[11.5px] text-[#6B7280] mt-1 mb-4 leading-snug">
            Pastiin detail yang kamu masukin sesuai dengan e-KTP/IKD ya!
          </p>

          <div className="space-y-3">
            <div className="rounded-xl border border-gray-300 focus-within:border-[#0EA5A0] px-3.5 py-2">
              <label className="block text-[9.5px] text-[#6B7280]">Tempat Lahir</label>
              <input
                type="text"
                value={data.birthPlace}
                onChange={(e) => updateData({ birthPlace: e.target.value })}
                className="w-full text-[13px] font-semibold text-[#14191A] outline-none"
              />
            </div>

            <div className="rounded-xl border border-gray-300 px-3.5 py-2 relative">
              <label className="block text-[9.5px] text-[#6B7280]">Jenis kelamin</label>
              <select
                value={data.gender}
                onChange={(e) => updateData({ gender: e.target.value })}
                className="w-full text-[13px] font-semibold text-[#14191A] outline-none bg-transparent appearance-none cursor-pointer"
              >
                <option value="Laki-Laki">Laki-Laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="rounded-xl border border-gray-300 px-3.5 py-2 relative">
              <label className="block text-[9.5px] text-[#6B7280]">Agama</label>
              <select
                value={data.religion}
                onChange={(e) => updateData({ religion: e.target.value })}
                className="w-full text-[13px] font-semibold text-[#14191A] outline-none bg-transparent appearance-none cursor-pointer"
              >
                {['Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Konghucu'].map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="rounded-xl border border-gray-300 px-3.5 py-2 relative">
              <label className="block text-[9.5px] text-[#6B7280]">Status perkawinan</label>
              <select
                value={data.maritalStatus}
                onChange={(e) => updateData({ maritalStatus: e.target.value })}
                className="w-full text-[13px] font-semibold text-[#14191A] outline-none bg-transparent appearance-none cursor-pointer"
              >
                {['Belum Kawin', 'Kawin', 'Cerai Hidup', 'Cerai Mati'].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="rounded-xl border border-gray-300 px-3.5 py-2 relative">
              <label className="block text-[9.5px] text-[#6B7280]">Kewarganegaraan</label>
              <select
                value={data.nationality}
                onChange={(e) => updateData({ nationality: e.target.value })}
                className="w-full text-[13px] font-semibold text-[#14191A] outline-none bg-transparent appearance-none cursor-pointer"
              >
                <option value="Warga Negara Indonesia">Warga Negara Indonesia</option>
                <option value="Warga Negara Asing">Warga Negara Asing</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="rounded-xl border border-gray-300 focus-within:border-[#0EA5A0] px-3.5 py-2 flex items-center gap-2">
              <div className="flex-1">
                <label className="block text-[9.5px] text-[#6B7280]">
                  Kota/kabupaten penerbit e-KTP
                </label>
                <input
                  type="text"
                  value={data.ktpCity}
                  onChange={(e) => updateData({ ktpCity: e.target.value })}
                  className="w-full text-[13px] font-semibold text-[#14191A] outline-none"
                />
              </div>
              <Info className="w-4 h-4 text-[#F58220] shrink-0" />
            </div>
          </div>
        </div>

        <div className="px-5 pt-2 pb-3 bg-white border-t border-gray-100 shrink-0">
          <PrimaryCta
            label="Lanjut"
            onClick={() => goToStep('22_konfirmasi_ringkasan_data')}
            hint={showHints}
          />
        </div>
      </div>
    );
  }

  // =========================================================================
  // 22 — KONFIRMASI RINGKASAN DATA (HAI, PUTRA NAGARA!)
  // =========================================================================
  if (stepId === '22_konfirmasi_ringkasan_data') {
    return (
      <div className="flex-1 flex flex-col bg-white overflow-hidden">
        <TopBackBar onBack={() => goToStep('21_isi_data_personal')} />
        <div className="flex-1 overflow-y-auto phone-scroll px-5 pb-4">
          <h1 className="text-[19px] font-extrabold text-[#14191A]">
            Hai, {data.fullName || 'Putra Nagara'}!
          </h1>
          <p className="text-[11.5px] text-[#6B7280] mt-1 mb-5 leading-relaxed">
            Sebelum kami bukain rekeningmu, cek dan pastiin dulu semua data kamu udah benar ya.
          </p>

          <h2 className="text-[12.5px] font-extrabold text-[#14191A] mb-2">
            Jenis kartu debit virtual kamu
          </h2>
          <div className="rounded-2xl border border-gray-200 p-3.5 flex items-center justify-between mb-5">
            <div>
              <p className="text-[13px] font-extrabold text-[#14191A]">{activeProduct.name}</p>
              <p className="text-[11px] text-[#6B7280] mt-0.5">{activeProduct.cardTypeLabel}</p>
            </div>
            <button
              type="button"
              onClick={() => goToStep(activeProduct.stepId)}
              className="text-[11.5px] font-bold text-[#F58220] underline underline-offset-2 cursor-pointer"
            >
              Ubah
            </button>
          </div>

          <button
            type="button"
            onClick={() => setDataPersonalExpanded((v) => !v)}
            className="w-full flex items-center justify-between mb-2.5 cursor-pointer"
          >
            <span className="text-[12.5px] font-extrabold text-[#14191A]">Data personal</span>
            {dataPersonalExpanded ? (
              <ChevronUp className="w-4 h-4 text-gray-600" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-600" />
            )}
          </button>

          {dataPersonalExpanded && (
            <div className="space-y-3">
              <div className="rounded-2xl border border-gray-200 p-3.5">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[12.5px] font-extrabold text-[#14191A]">
                    Data e-KTP/IKD
                  </span>
                  <button
                    type="button"
                    onClick={() => goToStep('21_isi_data_personal')}
                    className="text-[11.5px] font-bold text-[#F58220] underline underline-offset-2 cursor-pointer"
                  >
                    Ubah
                  </button>
                </div>
                <div className="space-y-2 text-[11.5px]">
                  {[
                    ['Tempat lahir', data.birthPlace],
                    ['Jenis kelamin', data.gender],
                    ['Agama', data.religion],
                    ['Status perkawinan', data.maritalStatus],
                    ['Kota penerbit e-KTP', data.ktpCity],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-2">
                      <span className="text-[#6B7280]">{k}</span>
                      <span className="font-semibold text-[#14191A] text-right">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 p-3.5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12.5px] font-extrabold text-[#14191A]">
                    Nama gadis ibu kandung
                  </span>
                  <button
                    type="button"
                    onClick={() => showTempToast('Bisa diubah sebelum proses konfirmasi')}
                    className="text-[11.5px] font-bold text-[#F58220] underline underline-offset-2 cursor-pointer"
                  >
                    Ubah
                  </button>
                </div>
                <div className="flex justify-between text-[11.5px]">
                  <span className="text-[#6B7280]">Nama lengkap</span>
                  <span className="font-semibold text-[#14191A]">{data.motherMaidenName}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="px-5 pt-2 pb-3 bg-white border-t border-gray-100 shrink-0">
          <PrimaryCta
            label="Lanjut"
            onClick={() => goToStep('23_tanda_tangan_digital')}
            hint={showHints}
          />
        </div>

        {toastMsg && (
          <div className="absolute top-12 left-4 right-4 bg-[#14191A] text-white text-[11px] px-3 py-2 rounded-xl shadow text-center z-30">
            {toastMsg}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 23 — TANDA TANGAN DIGITAL
  // =========================================================================
  if (stepId === '23_tanda_tangan_digital') {
    return (
      <div className="flex-1 flex flex-col bg-white justify-between overflow-hidden">
        <div className="flex-1 flex flex-col">
          <TopBackBar onBack={() => goToStep('22_konfirmasi_ringkasan_data')} />
          <div className="px-5 pt-1 flex-1 flex flex-col pb-3">
            <h1 className="text-[19px] font-extrabold text-[#14191A]">Tanda tangan kamu</h1>
            <p className="text-[11.5px] text-[#6B7280] mt-1 mb-4 leading-relaxed">
              Kami perlu tanda tanganmu buat keperluan verifikasi. Yuk, tanda tangan di sini sesuai
              dengan e-KTP kamu!
            </p>

            {/* Drawable Signature Box */}
            <div className="relative flex-1 rounded-2xl border border-gray-200 bg-[#FCFCFD] overflow-hidden min-h-[210px]">
              <canvas
                ref={canvasRef}
                width={310}
                height={340}
                onPointerDown={handleSigPointerDown}
                onPointerMove={handleSigPointerMove}
                onPointerUp={handleSigPointerUp}
                onPointerLeave={handleSigPointerUp}
                className="w-full h-full touch-none cursor-crosshair"
              />

              {!data.hasSignature && (
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-gray-400 px-6 text-center">
                  <span className="text-[12px] font-medium">
                    Goreskan tanda tangan di kotak ini
                  </span>
                  <span className="text-[10.5px] mt-1">
                    atau klik tombol “Isi TTD Contoh” di bawah
                  </span>
                </div>
              )}

              {/* Black Trash Clear Button (exact style from video) */}
              <button
                type="button"
                onClick={clearSignature}
                title="Hapus tanda tangan"
                className="absolute right-3 top-3 w-8 h-8 rounded-lg bg-[#14191A] text-white flex items-center justify-center hover:bg-black cursor-pointer shadow"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              {!isExportMode && !data.hasSignature && (
                <button
                  type="button"
                  onClick={drawSampleSignature}
                  className={`absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-teal-50 hover:bg-teal-100 border border-teal-200 text-[11px] font-bold text-[#0EA5A0] cursor-pointer ${
                    showHints ? 'satpam-hint-ring' : ''
                  }`}
                >
                  Isi TTD Contoh (“Putra N”)
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="px-5 pb-3 pt-1">
          <PrimaryCta
            label="Lanjut"
            disabled={!data.hasSignature}
            onClick={() => goToStep('24_rekening_dan_debit_jadi')}
            hint={showHints && data.hasSignature}
          />
        </div>
      </div>
    );
  }

  // =========================================================================
  // 24 — REKENING & KARTU DEBIT VIRTUAL SUDAH JADI!
  // =========================================================================
  if (stepId === '24_rekening_dan_debit_jadi') {
    const handleCopyRek = () => {
      navigator.clipboard?.writeText('316326313232').catch(() => {});
      setCopiedRek(true);
      setTimeout(() => setCopiedRek(false), 1800);
    };

    return (
      <div className="flex-1 flex flex-col bg-white overflow-hidden">
        <div className="flex-1 overflow-y-auto phone-scroll px-5 pt-4 pb-3">
          <h1 className="text-[19px] font-extrabold text-[#14191A] leading-snug">
            Rekening tabungan dan kartu debit virtual udah jadi!
          </h1>
          <p className="text-[11.5px] text-[#6B7280] mt-1.5 leading-relaxed mb-4">
            Kamu bisa download detailnya di sini atau langsung buat PIN kartu debit virtualmu.
          </p>

          {/* Product mini card */}
          <div className="rounded-2xl border border-gray-200 bg-gradient-to-r from-white via-white to-[#E6F8F5] p-3.5 flex items-center justify-between mb-3.5 overflow-hidden">
            <div className="pr-2">
              <p className="text-[14px] font-extrabold text-[#14191A]">{activeProduct.name}</p>
              <p className="text-[10.5px] text-[#6B7280] mt-0.5">{activeProduct.cardTypeLabel}</p>
            </div>
            <div className="w-20 h-14 shrink-0 rounded-xl bg-[#D8F3EE] flex items-center justify-center">
              <div className="w-12 h-8 rounded-md bg-gradient-to-br from-[#1E293B] to-[#334155] border border-[#F58220] p-1 flex flex-col justify-between shadow">
                <div className="w-3 h-2 rounded-[2px] bg-[#FDE68A]" />
                <div className="flex justify-end">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/90 -mr-1" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                </div>
              </div>
            </div>
          </div>

          {/* Account Details Card */}
          <div className="rounded-2xl border border-gray-200 p-4 space-y-2.5">
            {[
              { label: 'Pemilik rekening', value: data.fullName || 'Putra Nagara' },
              { label: 'Nomor debit virtual', value: '4105 05** **** 2003' },
              { label: 'Jenis tabungan', value: activeProduct.name },
              { label: 'Nomor rekening', value: '316326313232', copyable: true },
              { label: 'Setoran awal', value: activeProduct.initialDeposit },
              { label: 'Cabang pengelola', value: 'Cempaka Putih' },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between text-[11.5px] gap-2">
                <span className="text-[#6B7280]">{row.label}</span>
                <div className="flex items-center gap-1.5 font-bold text-[#14191A]">
                  <span>{row.value}</span>
                  {row.copyable && (
                    <button
                      type="button"
                      onClick={handleCopyRek}
                      className="text-[#F58220] hover:text-orange-700 cursor-pointer"
                      title="Salin nomor rekening"
                    >
                      {copiedRek ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  )}
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() => {
                setDownloadedReceipt(true);
                setTimeout(() => setDownloadedReceipt(false), 2000);
              }}
              className="mt-2 w-full py-2.5 rounded-full border border-gray-300 hover:bg-gray-50 flex items-center justify-center gap-1.5 text-[12px] font-bold text-[#14191A] cursor-pointer transition"
            >
              {downloadedReceipt ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Bukti Rekening Tersimpan</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="px-5 pt-2 pb-3 bg-white border-t border-gray-100 shrink-0">
          <PrimaryCta
            label="Buat PIN Debit Virtual"
            onClick={() => goToStep('25_buat_pin_debit_virtual')}
            hint={showHints}
          />
        </div>
      </div>
    );
  }

  // =========================================================================
  // 25 — BUAT PIN DEBIT VIRTUAL
  // =========================================================================
  if (stepId === '25_buat_pin_debit_virtual') {
    const pinOk =
      data.debitPin.length === 6 &&
      data.confirmDebitPin.length === 6 &&
      data.debitPin === data.confirmDebitPin &&
      !/^(\d)\1{5}$/.test(data.debitPin) &&
      data.debitPin !== '123456' &&
      data.debitPin !== '654321';

    const handleDebitDigit = (d: string) => {
      if (activeDebitField === 'pin') {
        const next = (data.debitPin.length >= 6 ? '' : data.debitPin) + d;
        updateData({ debitPin: next });
        if (next.length === 6) setActiveDebitField('confirm');
      } else {
        const next = (data.confirmDebitPin.length >= 6 ? '' : data.confirmDebitPin) + d;
        updateData({ confirmDebitPin: next });
      }
    };

    const handleDebitBackspace = () => {
      if (activeDebitField === 'pin') {
        updateData({ debitPin: data.debitPin.slice(0, -1) });
      } else {
        updateData({ confirmDebitPin: data.confirmDebitPin.slice(0, -1) });
      }
    };

    return (
      <div className="flex-1 flex flex-col bg-white justify-between overflow-hidden">
        <div>
          <TopBackBar onBack={() => goToStep('24_rekening_dan_debit_jadi')} />
          <div className="px-5 pt-1">
            <div className="flex items-center gap-1.5">
              <h1 className="text-[19px] font-extrabold text-[#14191A]">Buat PIN debit virtual</h1>
              <Info className="w-4 h-4 text-[#F58220]" />
            </div>
            <p className="text-[11.5px] text-[#6B7280] leading-relaxed mt-1 mb-5">
              PIN dipakai setiap kali kamu transaksi dengan debit virtual. Angkanya gak boleh
              berulang atau berurutan.
            </p>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setActiveDebitField('pin')}
                className={`w-full text-left rounded-xl border px-3.5 py-2.5 transition cursor-pointer ${
                  activeDebitField === 'pin' ? 'border-[#0EA5A0] bg-teal-50/20' : 'border-gray-300'
                }`}
              >
                <span className="block text-[9.5px] text-[#6B7280]">PIN kartu debit virtual</span>
                <div className="flex items-center gap-4 pt-2 pb-0.5 pl-1">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <span
                      key={i}
                      className={`w-2.5 h-2.5 rounded-full ${
                        i < data.debitPin.length ? 'bg-[#14191A]' : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setActiveDebitField('confirm')}
                className={`w-full text-left rounded-xl border px-3.5 py-2.5 transition cursor-pointer ${
                  activeDebitField === 'confirm'
                    ? 'border-[#0EA5A0] bg-teal-50/20'
                    : 'border-gray-300'
                }`}
              >
                <span className="block text-[9.5px] text-[#6B7280]">
                  Konfirmasi PIN kartu debit virtual
                </span>
                <div className="flex items-center gap-4 pt-2 pb-0.5 pl-1">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <span
                      key={i}
                      className={`w-2.5 h-2.5 rounded-full ${
                        i < data.confirmDebitPin.length ? 'bg-[#14191A]' : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
              </button>
            </div>
          </div>
        </div>

        <div>
          <div className="px-5 pb-3">
            <PrimaryCta
              label="Simpan PIN & Selesai"
              disabled={!pinOk}
              onClick={() => goToStep('26_selesai_selamat_datang')}
              hint={showHints && pinOk}
            />
          </div>
          <NumericPad onDigit={handleDebitDigit} onBackspace={handleDebitBackspace} />
        </div>
      </div>
    );
  }

  // =========================================================================
  // 26 — SELESAI! SELAMAT DATANG DI WONDR
  // =========================================================================
  return (
    <div className="flex-1 flex flex-col bg-white justify-between px-5 pt-10 pb-3 relative overflow-hidden">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <WelcomeCelebrationArt />

        <h1 className="text-[20px] font-extrabold text-[#14191A] leading-snug mt-5">
          Selamat datang di wondr,
          <br />
          {data.fullName || 'Putra Nagara'}!
        </h1>
        <p className="text-[11.8px] text-[#6B7280] leading-relaxed mt-3 max-w-[265px]">
          Kami udah kirim detail pembukaan rekening kamu ke email supaya kamu bisa cek kapan pun.
          Untuk sekarang, mari mulai eksplorasi!
        </p>
      </div>

      <div className="pt-4">
        <PrimaryCta
          label="Mulai dari Beranda"
          onClick={() => setShowBerandaModal(true)}
          hint={showHints}
        />
      </div>

      {showBerandaModal && (
        <div className="absolute inset-0 bg-black/45 flex items-end z-30">
          <div className="w-full bg-white rounded-t-[24px] p-5 space-y-3 text-center">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-[#0EA5A0] flex items-center justify-center mx-auto">
              <Check className="w-7 h-7" strokeWidth={3} />
            </div>
            <h3 className="text-[16px] font-extrabold text-[#14191A]">
              Simulasi Pembukaan Rekening Selesai!
            </h3>
            <p className="text-[11.5px] text-[#4B5563] leading-relaxed">
              Rekening <strong>{activeProduct.name}</strong> a.n.{' '}
              <strong>{data.fullName}</strong> sudah aktif dan siap digunakan transaksi di Beranda
              wondr by BNI.
            </p>
            <PrimaryCta label="Ulangi Simulasi dari Awal" onClick={onReset} />
            <button
              type="button"
              onClick={() => setShowBerandaModal(false)}
              className="w-full py-2 text-[12px] font-semibold text-gray-500 cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
