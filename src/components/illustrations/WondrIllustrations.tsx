import React from 'react';

export const WondrLogo: React.FC<{ size?: 'sm' | 'md' | 'lg'; light?: boolean }> = ({
  size = 'md',
  light = false,
}) => {
  const height = size === 'sm' ? 22 : size === 'lg' ? 36 : 28;
  const mainColor = light ? '#FFFFFF' : '#F58220';
  const barColor = '#4FD1C5';
  const subColor = light ? 'rgba(255,255,255,0.9)' : '#F58220';

  return (
    <svg
      height={height}
      viewBox="0 0 132 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="wondr by BNI"
    >
      <text
        x="0"
        y="27"
        fill={mainColor}
        fontFamily="Plus Jakarta Sans, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="30"
        letterSpacing="-1.2"
      >
        wondr
      </text>
      {/* Signature bar beneath the 'o' */}
      <rect x="28" y="31.5" width="16" height="4.2" rx="2.1" fill={barColor} />
      <text
        x="67"
        y="38"
        fill={subColor}
        fontFamily="Plus Jakarta Sans, -apple-system, sans-serif"
        fontWeight="700"
        fontSize="8.8"
      >
        by BNI
      </text>
    </svg>
  );
};

export const GlobalOnboardingIllustration: React.FC = () => (
  <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="320" y2="190" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ECFEFF" />
        <stop offset="1" stopColor="#F0FDF4" />
      </linearGradient>
      <linearGradient id="globeGrad" x1="160" y1="100" x2="160" y2="185" gradientUnits="userSpaceOnUse">
        <stop stopColor="#65D6CE" />
        <stop offset="1" stopColor="#3ABAB4" />
      </linearGradient>
    </defs>
    <rect x="8" y="8" width="304" height="174" rx="20" fill="url(#skyGrad)" />
    {/* Soft decorative clouds & circles */}
    <circle cx="52" cy="40" r="18" fill="#FFF7ED" />
    <circle cx="270" cy="42" r="22" fill="#E0F2FE" />
    {/* Globe curve */}
    <ellipse cx="160" cy="170" rx="126" ry="52" fill="url(#globeGrad)" opacity="0.9" />
    <path
      d="M78 158C96 144 128 140 156 146C184 152 214 142 238 154"
      stroke="#A7F3D0"
      strokeWidth="6"
      strokeLinecap="round"
      opacity="0.7"
    />
    {/* Paper plane / arrow lime */}
    <path d="M108 134L172 110L198 148L152 156L108 134Z" fill="#D8F05C" stroke="#1E293B" strokeWidth="1.5" />
    <path d="M172 110L152 156" stroke="#84CC16" strokeWidth="1.5" />

    {/* Floating Orange Debit Card Left */}
    <g transform="translate(22 104) rotate(-14)">
      <rect width="58" height="38" rx="7" fill="#F58220" stroke="#EA580C" strokeWidth="1.5" />
      <rect x="7" y="10" width="12" height="9" rx="2" fill="#FDE68A" />
      <rect x="7" y="25" width="28" height="3.5" rx="1.75" fill="#FED7AA" />
      <circle cx="44" cy="26" r="5" fill="#EF4444" opacity="0.9" />
      <circle cx="49" cy="26" r="5" fill="#FBBF24" opacity="0.9" />
    </g>

    {/* Floating QRIS Ticket Right */}
    <g transform="translate(242 98) rotate(12)">
      <rect width="50" height="54" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.8" />
      <rect x="7" y="8" width="14" height="14" rx="2" stroke="#1E293B" strokeWidth="2.2" />
      <rect x="11" y="12" width="6" height="6" fill="#F58220" />
      <rect x="28" y="8" width="14" height="14" rx="2" stroke="#1E293B" strokeWidth="2.2" />
      <rect x="32" y="12" width="6" height="6" fill="#1E293B" />
      <rect x="7" y="28" width="14" height="14" rx="2" stroke="#1E293B" strokeWidth="2.2" />
      <rect x="11" y="32" width="6" height="6" fill="#1E293B" />
      <rect x="28" y="28" width="6" height="6" fill="#0EA5A0" />
      <rect x="36" y="34" width="6" height="8" fill="#1E293B" />
    </g>

    {/* Left Character (hijab traveler with luggage) */}
    <g transform="translate(64 52)">
      <rect x="4" y="34" width="20" height="24" rx="4" fill="#9B8AFB" stroke="#4C1D95" strokeWidth="1.4" />
      <circle cx="34" cy="18" r="10" fill="#FDBA74" />
      <path d="M24 18C24 11 30 7 35 7C41 7 45 12 44 21L38 28H26L24 18Z" fill="#A855F7" />
      <path d="M24 28H44L48 54H20L24 28Z" fill="#C084FC" />
      <line x1="28" y1="54" x2="26" y2="70" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="39" y1="54" x2="42" y2="70" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
    </g>

    {/* Center Character (happy runner in orange jacket) */}
    <g transform="translate(132 34)">
      <circle cx="28" cy="18" r="10.5" fill="#FDBA74" />
      <path d="M18 16C19 9 25 6 32 7C36 8 39 11 38 15C33 13 24 13 18 16Z" fill="#1E293B" />
      {/* Jacket */}
      <path d="M16 30C18 27 38 27 40 30L44 58H14L16 30Z" fill="#F58220" />
      <rect x="24" y="30" width="9" height="28" fill="#FFFFFF" />
      {/* Arms raised */}
      <path d="M16 34L4 46" stroke="#F58220" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M40 34L54 24" stroke="#F58220" strokeWidth="5.5" strokeLinecap="round" />
      {/* Legs */}
      <path d="M22 58L14 82" stroke="#1E293B" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M35 58L46 78" stroke="#1E293B" strokeWidth="5.5" strokeLinecap="round" />
    </g>

    {/* Right Character (jumping with orange bag) */}
    <g transform="translate(206 44)">
      <circle cx="26" cy="18" r="9.5" fill="#FDBA74" />
      <path d="M17 16C18 10 24 7 32 9C35 10 36 14 35 17C30 14 23 14 17 16Z" fill="#1E293B" />
      <path d="M15 29H37L40 52H12L15 29Z" fill="#34D399" />
      <path d="M16 52L10 68" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M34 52L44 64" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
      {/* Floating bag */}
      <rect x="34" y="14" width="24" height="22" rx="5" fill="#F97316" stroke="#C2410C" strokeWidth="1.2" />
      <path d="M41 14V10C41 8 51 8 51 10V14" stroke="#C2410C" strokeWidth="2" />
    </g>

    {/* Floating currency coins */}
    <circle cx="98" cy="36" r="9" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.4" />
    <text x="95" y="40" fill="#854D0E" fontSize="10" fontWeight="800">$</text>
    <circle cx="204" cy="32" r="8.5" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.4" />
    <text x="200.5" y="36" fill="#FFFFFF" fontSize="9.5" fontWeight="800">€</text>
    <circle cx="118" cy="108" r="7.5" fill="#FB923C" />
    <text x="115" y="111.5" fill="#FFFFFF" fontSize="9" fontWeight="800">¥</text>
  </svg>
);

export const WondrZIllustration: React.FC = () => (
  <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
    <defs>
      <linearGradient id="wzSky" x1="0" y1="0" x2="320" y2="120" gradientUnits="userSpaceOnUse">
        <stop stopColor="#BAE6FD" />
        <stop offset="1" stopColor="#FED7AA" />
      </linearGradient>
    </defs>
    <rect x="8" y="8" width="304" height="174" rx="18" fill="url(#wzSky)" />
    {/* City buildings */}
    <rect x="14" y="42" width="46" height="90" rx="6" fill="#F97316" />
    <rect x="22" y="54" width="12" height="14" rx="2" fill="#FED7AA" />
    <rect x="40" y="54" width="12" height="14" rx="2" fill="#FED7AA" />
    <rect x="22" y="76" width="12" height="14" rx="2" fill="#FED7AA" />
    <rect x="64" y="64" width="38" height="68" rx="5" fill="#38BDF8" />
    <rect x="220" y="48" width="44" height="84" rx="6" fill="#A855F7" />
    <rect x="268" y="60" width="38" height="72" rx="6" fill="#FB7185" />
    {/* Street / crosswalk */}
    <path d="M8 132H312V164C312 174 304 182 294 182H26C16 182 8 174 8 164V132Z" fill="#7C3AED" opacity="0.22" />
    <path d="M90 132H230L256 182H64L90 132Z" fill="#334155" opacity="0.7" />
    <rect x="112" y="144" width="18" height="28" rx="3" fill="#FFFFFF" opacity="0.9" />
    <rect x="151" y="144" width="18" height="28" rx="3" fill="#FFFFFF" opacity="0.9" />
    <rect x="190" y="144" width="18" height="28" rx="3" fill="#FFFFFF" opacity="0.9" />
    {/* Kid 1 Left (blue hoodie & orange cap) */}
    <g transform="translate(82 54)">
      <circle cx="24" cy="20" r="12" fill="#FDBA74" />
      <path d="M11 18C12 9 20 5 30 7C36 8 39 13 38 18H11Z" fill="#EF4444" />
      <rect x="12" y="34" width="24" height="32" rx="8" fill="#3B82F6" />
      <path d="M12 40L2 54" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" />
      <path d="M36 40L48 32" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" />
      <path d="M18 66L10 92" stroke="#1E3A8A" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M30 66L40 90" stroke="#1E3A8A" strokeWidth="6.5" strokeLinecap="round" />
    </g>
    {/* Kid 2 Right (running with backpack) */}
    <g transform="translate(184 56)">
      <rect x="28" y="34" width="16" height="24" rx="5" fill="#F58220" />
      <circle cx="22" cy="20" r="11.5" fill="#FDBA74" />
      <path d="M11 17C12 9 22 6 31 11C34 13 34 17 32 19C26 15 17 15 11 17Z" fill="#0F172A" />
      <rect x="10" y="33" width="24" height="30" rx="8" fill="#14B8A6" />
      <path d="M10 39L0 48" stroke="#14B8A6" strokeWidth="6" strokeLinecap="round" />
      <path d="M16 63L8 88" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
      <path d="M28 63L38 86" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
    </g>
    {/* Badge wondrZ */}
    <rect x="126" y="20" width="68" height="24" rx="12" fill="#FFFFFF" opacity="0.92" />
    <text x="139" y="36" fill="#F58220" fontSize="12" fontWeight="800">wondrZ</text>
  </svg>
);

export const EKtpHandIllustration: React.FC = () => (
  <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-36 h-32 mx-auto">
    <circle cx="90" cy="76" r="56" fill="#9B8AFB" opacity="0.88" />
    {/* Sleeve & wrist */}
    <path d="M32 96L56 80L72 104L42 120L32 96Z" fill="#1E293B" />
    <path d="M48 86L68 72L82 94L62 108L48 86Z" fill="#F58220" />
    {/* Hand */}
    <path
      d="M58 76C64 62 84 44 102 42C110 41 115 47 110 54L96 68H116C123 68 124 78 116 82L108 86L106 102C100 109 80 112 68 104L58 76Z"
      fill="#FDBA74"
      stroke="#9A3412"
      strokeWidth="1.3"
    />
    {/* e-KTP mini card */}
    <g transform="translate(86 52) rotate(-5)">
      <rect width="66" height="42" rx="6" fill="#B6E6F8" stroke="#0F172A" strokeWidth="2" />
      <rect x="4" y="4" width="58" height="6" rx="2" fill="#7DD3FC" />
      <rect x="6" y="15" width="32" height="3.2" rx="1.6" fill="#0F172A" opacity="0.7" />
      <rect x="6" y="22" width="26" height="2.8" rx="1.4" fill="#0F172A" opacity="0.45" />
      <rect x="6" y="28" width="29" height="2.8" rx="1.4" fill="#0F172A" opacity="0.45" />
      <rect x="42" y="14" width="18" height="22" rx="3" fill="#EF4444" opacity="0.85" />
      <circle cx="51" cy="22" r="4.2" fill="#FDE68A" />
      <path d="M45 34C46 29 56 29 57 34" fill="#1E293B" />
    </g>
  </svg>
);

export const EKtpCardSvg: React.FC<{
  nik?: string;
  name?: string;
  birthPlace?: string;
  birthDate?: string;
  gender?: string;
  religion?: string;
  maritalStatus?: string;
  compact?: boolean;
}> = ({
  nik = '1234567890123456',
  name = 'PUTRA NAGARA',
  birthPlace = 'PEKANBARU',
  birthDate = '16-10-1994',
  gender = 'LAKI-LAKI',
  religion = 'HINDU',
  maritalStatus = 'BELUM KAWIN',
  compact = false,
}) => (
  <svg
    viewBox="0 0 340 212"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-auto rounded-xl shadow-md ${compact ? '' : 'border border-sky-200/70'}`}
  >
    <defs>
      <linearGradient id="ktpBg" x1="0" y1="0" x2="340" y2="212" gradientUnits="userSpaceOnUse">
        <stop stopColor="#BEE9F7" />
        <stop offset="0.52" stopColor="#D7F1FA" />
        <stop offset="1" stopColor="#9EDAF2" />
      </linearGradient>
    </defs>
    <rect width="340" height="212" rx="12" fill="url(#ktpBg)" />
    {/* Subtle security wave pattern */}
    <path d="M0 156C80 132 160 180 240 154C284 140 315 148 340 162V212H0V156Z" fill="#7DD3FC" opacity="0.22" />
    <circle cx="278" cy="40" r="44" fill="#38BDF8" opacity="0.1" />

    {/* Header */}
    <text x="170" y="21" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800" letterSpacing="0.4">
      PROVINSI DKI JAKARTA
    </text>
    <text x="170" y="34" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="700" letterSpacing="0.3">
      JAKARTA SELATAN
    </text>
    <line x1="16" y1="40" x2="324" y2="40" stroke="#0F172A" strokeOpacity="0.15" strokeWidth="1" />

    {/* NIK */}
    <text x="16" y="57" fill="#0F172A" fontSize="10.5" fontWeight="800">NIK</text>
    <text x="92" y="57" fill="#0F172A" fontSize="11.4" fontWeight="800" letterSpacing="0.6">
      : {nik}
    </text>

    {/* Details */}
    <g fill="#0F172A" fontSize="7.4" fontWeight="600">
      <text x="16" y="73">Nama</text>
      <text x="92" y="73" fontWeight="800">: {name.toUpperCase()}</text>

      <text x="16" y="85">Tempat/Tgl Lahir</text>
      <text x="92" y="85">: {birthPlace.toUpperCase()}, {birthDate}</text>

      <text x="16" y="97">Jenis Kelamin</text>
      <text x="92" y="97">: {gender.toUpperCase()}</text>
      <text x="180" y="97">Gol. Darah: A</text>

      <text x="16" y="109">Alamat</text>
      <text x="92" y="109">: JL. JENDERAL SUDIRMAN</text>

      <text x="26" y="121">RT/RW</text>
      <text x="92" y="121">: 002/014</text>

      <text x="26" y="133">Kel/Desa</text>
      <text x="92" y="133">: KUNINGAN BARAT</text>

      <text x="26" y="145">Kecamatan</text>
      <text x="92" y="145">: MAMPANG PRAPATAN</text>

      <text x="16" y="157">Agama</text>
      <text x="92" y="157">: {religion.toUpperCase()}</text>

      <text x="16" y="169">Status Perkawinan</text>
      <text x="92" y="169">: {maritalStatus.toUpperCase()}</text>

      <text x="16" y="181">Pekerjaan</text>
      <text x="92" y="181">: KARYAWAN SWASTA</text>

      <text x="16" y="193">Kewarganegaraan</text>
      <text x="92" y="193">: WNI</text>

      <text x="16" y="204">Berlaku Hingga</text>
      <text x="92" y="204">: SEUMUR HIDUP</text>
    </g>

    {/* Photo Box */}
    <g transform="translate(248 52)">
      <rect width="74" height="94" rx="5" fill="#2563EB" />
      {/* Portrait inside blue photo */}
      <circle cx="37" cy="38" r="17" fill="#FDBA74" />
      <path d="M20 34C21 20 31 15 43 17C51 19 55 26 54 35C48 29 29 29 20 34Z" fill="#0F172A" />
      <circle cx="31" cy="38" r="1.8" fill="#0F172A" />
      <circle cx="43" cy="38" r="1.8" fill="#0F172A" />
      <path d="M32 46C35 49 39 49 42 46" stroke="#9A3412" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 94C13 71 23 61 37 61C51 61 61 71 62 94H12Z" fill="#F58220" />
      <path d="M28 61L37 74L46 61" fill="#FFFFFF" />
    </g>

    {/* Issued city & signature */}
    <text x="285" y="160" textAnchor="middle" fill="#0F172A" fontSize="7" fontWeight="700">
      JAKARTA SELATAN
    </text>
    <text x="285" y="170" textAnchor="middle" fill="#0F172A" fontSize="6.5" fontWeight="600">
      28-05-2020
    </text>
    <path
      d="M262 191C268 180 274 196 280 184C286 175 292 195 304 182"
      stroke="#0F172A"
      strokeWidth="1.6"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

export const FaceGuideIllustration: React.FC = () => (
  <svg viewBox="0 0 300 156" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto rounded-2xl">
    <rect width="300" height="156" rx="16" fill="#D5EFEA" />
    {/* Room wall window */}
    <rect x="228" y="20" width="52" height="58" rx="6" fill="#A7DDD4" stroke="#7CC4B8" strokeWidth="2" />
    <line x1="254" y1="20" x2="254" y2="78" stroke="#7CC4B8" strokeWidth="2" />
    {/* Overhead light beam */}
    <polygon points="150,24 58,156 242,156" fill="#FEF3C7" opacity="0.65" />
    {/* Hanging lamp */}
    <line x1="150" y1="0" x2="150" y2="18" stroke="#0F766E" strokeWidth="2.5" />
    <path d="M132 28C132 19 168 19 168 28H132Z" fill="#0D9488" />
    <circle cx="150" cy="30" r="5" fill="#FDE047" />
    {/* Person taking selfie */}
    <g transform="translate(88 40)">
      {/* Head */}
      <circle cx="38" cy="30" r="17" fill="#FDBA74" />
      <path d="M21 28C22 14 34 9 46 13C53 16 56 23 54 31C48 24 31 24 21 28Z" fill="#0F172A" />
      {/* Shirt */}
      <path d="M16 54C18 47 58 47 60 54L66 116H10L16 54Z" fill="#F58220" />
      {/* Arm holding phone */}
      <path d="M54 64L84 68L92 48" stroke="#F58220" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      {/* Phone */}
      <rect x="84" y="26" width="24" height="40" rx="4.5" fill="#1E293B" />
      <rect x="87" y="29" width="18" height="34" rx="2.5" fill="#FFFFFF" />
      <circle cx="96" cy="43" r="4.5" fill="#FDBA74" />
      <path d="M90 56C91 51 101 51 102 56" fill="#F58220" />
    </g>
  </svg>
);

export const FaceCameraPortrait: React.FC<{ blinking?: boolean }> = ({ blinking = false }) => (
  <svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <defs>
      <radialGradient id="faceBg" cx="50%" cy="45%" r="55%">
        <stop stopColor="#E2E8F0" />
        <stop offset="1" stopColor="#CBD5E1" />
      </radialGradient>
    </defs>
    <circle cx="110" cy="110" r="110" fill="url(#faceBg)" />
    {/* Shoulders / dark t-shirt */}
    <path d="M28 220C34 172 68 156 110 156C152 156 186 172 192 220H28Z" fill="#1E293B" />
    {/* Neck */}
    <rect x="94" y="138" width="32" height="28" rx="10" fill="#E6A97B" />
    {/* Ears */}
    <ellipse cx="66" cy="102" rx="8" ry="13" fill="#E6A97B" />
    <ellipse cx="154" cy="102" rx="8" ry="13" fill="#E6A97B" />
    {/* Head shape */}
    <rect x="70" y="50" width="80" height="100" rx="38" fill="#F3BA8E" />
    {/* Hair */}
    <path
      d="M68 88C66 56 83 36 112 36C140 36 154 55 152 88C146 70 134 62 110 62C86 62 74 70 68 88Z"
      fill="#111827"
    />
    {/* Eyebrows */}
    <path d="M84 89C90 85 97 85 102 88" stroke="#1F2937" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M118 88C123 85 130 85 136 89" stroke="#1F2937" strokeWidth="3.2" strokeLinecap="round" />
    {/* Eyes */}
    {blinking ? (
      <>
        <path d="M86 100C90 103 97 103 101 100" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M119 100C123 103 130 103 134 100" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
      </>
    ) : (
      <>
        <ellipse cx="93" cy="99" rx="5.5" ry="4.5" fill="#FFFFFF" />
        <circle cx="93" cy="99" r="3" fill="#111827" />
        <ellipse cx="127" cy="99" rx="5.5" ry="4.5" fill="#FFFFFF" />
        <circle cx="127" cy="99" r="3" fill="#111827" />
      </>
    )}
    {/* Nose */}
    <path d="M110 99V114C108 116 112 116 114 114" stroke="#C5885D" strokeWidth="2.2" strokeLinecap="round" />
    {/* Friendly smile */}
    <path d="M97 127C104 133 116 133 123 127" stroke="#8C4B32" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

export const SavingsMulticurrencyArt: React.FC = () => (
  <svg viewBox="0 0 320 112" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-[86px]">
    {/* Floating currency labels */}
    <g fill="#6D28D9" fontSize="9" fontWeight="800" opacity="0.45">
      <text x="16" y="76" transform="rotate(-18 16 76)">CNY</text>
      <text x="34" y="48" transform="rotate(-12 34 48)">MYR</text>
      <text x="58" y="34" transform="rotate(-6 58 34)">AUD</text>
      <text x="48" y="64" transform="rotate(-10 48 64)">EUR</text>
      <text x="26" y="92" transform="rotate(-8 26 92)">SAR</text>
      <text x="218" y="32" transform="rotate(8 218 32)">JPY</text>
      <text x="246" y="40" transform="rotate(14 246 40)">KRW</text>
      <text x="276" y="54" transform="rotate(18 276 54)">THB</text>
      <text x="256" y="66" transform="rotate(12 256 66)">GBP</text>
      <text x="272" y="88" transform="rotate(16 272 88)">SGD</text>
      <text x="240" y="92" transform="rotate(8 240 92)">HKD</text>
    </g>
    {/* Traveler woman with sunhat & shopping bags */}
    <g transform="translate(116 12)">
      <ellipse cx="44" cy="20" rx="22" ry="7" fill="#FBBF24" stroke="#B45309" strokeWidth="1.2" />
      <circle cx="44" cy="25" r="11" fill="#FDBA74" />
      <path d="M32 39H56L62 96H26L32 39Z" fill="#0F172A" />
      <path d="M36 39L44 54L52 39" fill="#FFFFFF" />
      {/* Shopping bags */}
      <rect x="6" y="56" width="24" height="28" rx="4" fill="#F59E0B" stroke="#B45309" strokeWidth="1.2" />
      <path d="M13 56V51C13 48 23 48 23 51V56" stroke="#B45309" strokeWidth="1.8" />
      <rect x="62" y="44" width="22" height="15" rx="3" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.2" />
    </g>
  </svg>
);

export const SavingsTaplusBisnisArt: React.FC = () => (
  <svg viewBox="0 0 320 112" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-[86px]">
    {/* Shop shelves background */}
    <rect x="14" y="28" width="292" height="72" rx="10" fill="#FEF9C3" opacity="0.7" />
    <line x1="24" y1="54" x2="296" y2="54" stroke="#D97706" strokeWidth="2.5" opacity="0.45" />
    <line x1="24" y1="82" x2="296" y2="82" stroke="#D97706" strokeWidth="2.5" opacity="0.45" />
    {/* Boxes/jars on shelf */}
    <rect x="34" y="34" width="18" height="18" rx="3" fill="#B45309" opacity="0.65" />
    <rect x="58" y="38" width="14" height="14" rx="3" fill="#F59E0B" opacity="0.7" />
    <rect x="242" y="32" width="18" height="20" rx="3" fill="#B45309" opacity="0.65" />
    <rect x="266" y="36" width="16" height="16" rx="3" fill="#D97706" opacity="0.65" />
    {/* Business owner */}
    <g transform="translate(118 14)">
      <circle cx="42" cy="24" r="13" fill="#FDBA74" />
      <path d="M29 22C30 11 40 8 51 11C55 13 56 19 54 24C48 18 35 18 29 22Z" fill="#0F172A" />
      <rect x="34" y="21" width="6" height="4" rx="1.5" stroke="#0F172A" strokeWidth="1.2" />
      <rect x="44" y="21" width="6" height="4" rx="1.5" stroke="#0F172A" strokeWidth="1.2" />
      {/* Shirt & Apron */}
      <path d="M22 42H62L68 98H16L22 42Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
      <path d="M36 42L42 54L48 42" fill="#0EA5A0" />
      {/* Tablet / notes */}
      <rect x="4" y="56" width="30" height="24" rx="4" fill="#1E293B" />
      <rect x="7" y="59" width="24" height="18" rx="2" fill="#E0F2FE" />
    </g>
  </svg>
);

export const SavingsTaplusArt: React.FC = () => (
  <svg viewBox="0 0 320 112" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-[86px]">
    {/* Commuter train windows */}
    <rect x="26" y="20" width="74" height="46" rx="8" fill="#A7F3D0" stroke="#0F766E" strokeWidth="1.8" opacity="0.7" />
    <rect x="220" y="20" width="74" height="46" rx="8" fill="#A7F3D0" stroke="#0F766E" strokeWidth="1.8" opacity="0.7" />
    {/* Smiling user holding card */}
    <g transform="translate(116 14)">
      <circle cx="44" cy="24" r="13" fill="#FDBA74" />
      <path d="M31 22C32 11 43 8 53 12C57 14 58 19 56 24C49 18 37 18 31 22Z" fill="#0F172A" />
      <rect x="36" y="21" width="6" height="4" rx="1.5" stroke="#0F172A" strokeWidth="1.2" />
      <rect x="46" y="21" width="6" height="4" rx="1.5" stroke="#0F172A" strokeWidth="1.2" />
      <path d="M24 42H64L68 98H20L24 42Z" fill="#FBBF24" />
      {/* Shoulder bag strap */}
      <line x1="30" y1="42" x2="58" y2="96" stroke="#1E293B" strokeWidth="5" />
      {/* Holding BNI Debit Card */}
      <rect x="-4" y="42" width="28" height="18" rx="3.5" fill="#1E293B" stroke="#F58220" strokeWidth="1.3" />
      <rect x="0" y="47" width="8" height="5" rx="1" fill="#FDE68A" />
    </g>
  </svg>
);

export const WelcomeCelebrationArt: React.FC = () => (
  <svg viewBox="0 0 300 185" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-44">
    {/* Confetti & ribbons */}
    <circle cx="42" cy="44" r="5" fill="#F58220" />
    <circle cx="258" cy="48" r="5" fill="#4FD1C5" />
    <circle cx="88" cy="26" r="4" fill="#A855F7" />
    <circle cx="216" cy="28" r="4.5" fill="#FACC15" />
    <path d="M56 28C64 22 72 34 80 28" stroke="#4FD1C5" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M222 44C230 38 238 50 246 44" stroke="#F58220" strokeWidth="2.5" strokeLinecap="round" />
    {/* Flags */}
    <line x1="120" y1="22" x2="128" y2="82" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M120 22L152 30L123 46Z" fill="#4FD1C5" />
    <line x1="176" y1="22" x2="168" y2="82" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M176 22L206 32L173 46Z" fill="#F58220" />

    {/* 4 Happy Friends Jumping */}
    {/* Friend 1 (purple) */}
    <g transform="translate(52 72)">
      <circle cx="22" cy="18" r="10" fill="#FDBA74" />
      <path d="M12 18C12 10 22 7 31 12L30 28H14L12 18Z" fill="#7C3AED" />
      <path d="M12 30H32L36 62H8L12 30Z" fill="#A855F7" />
      <path d="M16 62L10 88" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
      <path d="M28 62L36 86" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
    </g>
    {/* Friend 2 (orange center-left) */}
    <g transform="translate(104 60)">
      <circle cx="24" cy="18" r="10.5" fill="#FDBA74" />
      <path d="M14 16C15 9 24 6 33 11C35 14 34 18 32 19C26 15 19 15 14 16Z" fill="#0F172A" />
      <path d="M12 30H36L40 66H8L12 30Z" fill="#F58220" />
      <path d="M12 36L2 18" stroke="#F58220" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M36 36L48 16" stroke="#F58220" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M18 66L12 96" stroke="#1E293B" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M30 66L38 94" stroke="#1E293B" strokeWidth="5.5" strokeLinecap="round" />
    </g>
    {/* Friend 3 (teal center-right) */}
    <g transform="translate(158 64)">
      <circle cx="24" cy="18" r="10" fill="#FDBA74" />
      <path d="M14 15C16 8 28 7 34 15C28 13 20 13 14 15Z" fill="#0F172A" />
      <path d="M12 30H36L38 64H10L12 30Z" fill="#2DD4BF" />
      <path d="M12 36L2 20" stroke="#2DD4BF" strokeWidth="5" strokeLinecap="round" />
      <path d="M36 36L46 20" stroke="#2DD4BF" strokeWidth="5" strokeLinecap="round" />
      <path d="M18 64L12 92" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
      <path d="M30 64L38 92" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
    </g>
    {/* Friend 4 (yellow right) */}
    <g transform="translate(206 74)">
      <circle cx="22" cy="18" r="9.5" fill="#FDBA74" />
      <path d="M12 16C14 9 25 8 31 15C26 13 18 13 12 16Z" fill="#1E293B" />
      <path d="M12 29H32L35 60H9L12 29Z" fill="#FBBF24" />
      <path d="M32 34L44 18" stroke="#FBBF24" strokeWidth="5" strokeLinecap="round" />
      <path d="M16 60L10 86" stroke="#1E293B" strokeWidth="4.8" strokeLinecap="round" />
      <path d="M28 60L36 84" stroke="#1E293B" strokeWidth="4.8" strokeLinecap="round" />
    </g>
  </svg>
);
