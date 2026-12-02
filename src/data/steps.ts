export type PhaseId = 'persiapan' | 'registrasi' | 'kyc' | 'keamanan' | 'tabungan';

export interface StepFaq {
  q: string;
  a: string;
}

export interface OnboardingStep {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  phase: PhaseId;
  videoTimestamp: string;
  videoRefImage: string;
  scriptSatpam: string;
  actionsOnScreen: string[];
  tipsNasabah: string[];
  faqs: StepFaq[];
  highlightAction: string;
}

export interface PhaseInfo {
  id: PhaseId;
  label: string;
  color: string;
  badgeBg: string;
  badgeText: string;
}

export const PHASES: PhaseInfo[] = [
  {
    id: 'persiapan',
    label: '1. Persiapan & Persetujuan',
    color: '#F58220',
    badgeBg: 'bg-orange-50',
    badgeText: 'text-orange-700',
  },
  {
    id: 'registrasi',
    label: '2. Data Awal & Verifikasi OTP',
    color: '#0EA5A0',
    badgeBg: 'bg-teal-50',
    badgeText: 'text-teal-700',
  },
  {
    id: 'kyc',
    label: '3. Verifikasi e-KTP & Wajah',
    color: '#7C3AED',
    badgeBg: 'bg-violet-50',
    badgeText: 'text-violet-700',
  },
  {
    id: 'keamanan',
    label: '4. Password, PIN & Email',
    color: '#0284C7',
    badgeBg: 'bg-sky-50',
    badgeText: 'text-sky-700',
  },
  {
    id: 'tabungan',
    label: '5. Pilih Tabungan & Aktivasi',
    color: '#059669',
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-700',
  },
];

export type SavingsProductId = 'multicurrency' | 'taplus-bisnis' | 'taplus';

export interface SavingsProduct {
  id: SavingsProductId;
  stepId: string;
  name: string;
  cardHeadline: string;
  cardSubtitle: string;
  minBalance: string;
  adminFee: string;
  initialDeposit: string;
  cardTypeLabel: string;
  recommended?: boolean;
  ctaLabel: string;
  headerBg: string;
  features: { label: string; icon: 'card' | 'exchange' | 'currency' | 'qris' | 'loan' | 'ebanking' }[];
}

export const SAVINGS_PRODUCTS: SavingsProduct[] = [
  {
    id: 'multicurrency',
    stepId: '18_pilih_tabungan_multicurrency',
    name: 'wondr multicurrency',
    cardHeadline: 'Tabungan untuk semua transaksi',
    cardSubtitle: 'wondr multicurrency praktis untuk kebutuhan harian kamu di dalam dan luar negeri.',
    minBalance: 'Bebas saldo minimum',
    adminFee: 'Gratis',
    initialDeposit: 'Rp0',
    cardTypeLabel: 'BNI Mastercard Debit Virtual Multicurrency',
    recommended: true,
    ctaLabel: 'Pilih Tabungan & Lanjut',
    headerBg: 'from-[#E9E4FA] to-[#F3EFFD]',
    features: [
      { label: 'Dapat Mastercard yang bisa dipakai di 32+ negara', icon: 'card' },
      { label: 'Tukar mata uang kapan saja', icon: 'exchange' },
      { label: 'Bisa pilih mata uang sesuai kebutuhan', icon: 'currency' },
    ],
  },
  {
    id: 'taplus-bisnis',
    stepId: '19_pilih_tabungan_taplus_bisnis',
    name: 'Taplus Bisnis',
    cardHeadline: 'Tabungan untuk tumbuhin bisnis',
    cardSubtitle: 'Taplus Bisnis ada untuk dukung kamu atur keuangan bisnismu.',
    minBalance: 'Bebas saldo minimum',
    adminFee: 'Rp10.000/bulan',
    initialDeposit: 'Rp1.000.000',
    cardTypeLabel: 'BNI Mastercard Debit Virtual Gold',
    ctaLabel: 'Pilih Tabungan & Lanjut',
    headerBg: 'from-[#FFE596] to-[#FFF2C2]',
    features: [
      { label: 'Dapat Mastercard Gold buat transaksi di mana saja', icon: 'card' },
      { label: 'Dapat fasilitas QRIS & EDC BNI', icon: 'qris' },
      { label: 'Mudah dapat pinjaman bisnis', icon: 'loan' },
    ],
  },
  {
    id: 'taplus',
    stepId: '20_pilih_tabungan_taplus',
    name: 'Taplus',
    cardHeadline: 'Transaksi sehari-hari',
    cardSubtitle: 'TAPLUS bikin urusan transaksi di mana saja dan kapan saja jadi lebih mudah.',
    minBalance: 'Rp150.000',
    adminFee: 'Rp11.000/bulan',
    initialDeposit: 'Rp250.000',
    cardTypeLabel: 'BNI Mastercard Debit Virtual Gold',
    ctaLabel: 'Lanjut',
    headerBg: 'from-[#C8EFE9] to-[#E6F8F5]',
    features: [
      { label: 'Dapat kartu debit Mastercard Gold buat transaksi di mana saja', icon: 'card' },
      { label: 'Akses ke semua channel e-banking', icon: 'ebanking' },
    ],
  },
];

export interface PrototypeFormData {
  lang: 'ID' | 'EN';
  consentMain: boolean;
  consentPromoBni: boolean;
  consentPromoPartner: boolean;
  nickname: string;
  referralCode: string;
  referralPhone: string;
  countryCode: string;
  phoneNumber: string;
  otpMethod: 'SMS' | 'WhatsApp';
  otpCode: string;
  ktpCaptured: boolean;
  nik: string;
  fullName: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  faceVerified: boolean;
  password: string;
  confirmPassword: string;
  wondrPin: string;
  email: string;
  selectedProduct: SavingsProductId;
  productTermsChecked: boolean;
  birthPlace: string;
  gender: string;
  religion: string;
  maritalStatus: string;
  nationality: string;
  ktpCity: string;
  motherMaidenName: string;
  hasSignature: boolean;
  debitPin: string;
  confirmDebitPin: string;
}

export const INITIAL_FORM_DATA: PrototypeFormData = {
  lang: 'ID',
  consentMain: true,
  consentPromoBni: true,
  consentPromoPartner: true,
  nickname: 'Putra Nagara',
  referralCode: '',
  referralPhone: '',
  countryCode: '+62',
  phoneNumber: '812345678',
  otpMethod: 'SMS',
  otpCode: '384646',
  ktpCaptured: true,
  nik: '1234567890123456',
  fullName: 'Putra Nagara',
  birthDay: '16',
  birthMonth: '10',
  birthYear: '1994',
  faceVerified: false,
  password: 'Wondr@2025',
  confirmPassword: 'Wondr@2025',
  wondrPin: '',
  email: 'putra.nagara@gmail.com',
  selectedProduct: 'taplus',
  productTermsChecked: true,
  birthPlace: 'Pekanbaru',
  gender: 'Laki-Laki',
  religion: 'Hindu',
  maritalStatus: 'Belum Kawin',
  nationality: 'Warga Negara Indonesia',
  ktpCity: 'Jakarta Selatan',
  motherMaidenName: 'Putri Nagara',
  hasSignature: false,
  debitPin: '258046',
  confirmDebitPin: '258046',
};

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: '01_onboarding_mulai_sekarang',
    number: '01',
    shortTitle: 'Halaman Awal wondr',
    title: 'Selamat Datang di wondr by BNI',
    phase: 'persiapan',
    videoTimestamp: '0:08',
    videoRefImage: '01_onboarding_mulai_sekarang.png',
    scriptSatpam:
      '“Selamat pagi Bapak/Ibu. Pembukaan rekening BNI sekarang bisa langsung lewat aplikasi wondr by BNI tanpa antre. Setelah download di Play Store atau App Store, tampilannya seperti ini—tinggal klik tombol Mulai Sekarang.”',
    actionsOnScreen: [
      'Pastikan bahasa di pojok kanan atas sudah ID (atau EN jika nasabah WNA/berbahasa Inggris).',
      'Ketuk tombol hijau tosca “Mulai Sekarang”.',
      'Jika nasabah punya kode promo/referral, bisa juga klik “Masukkan di sini” di bagian bawah.',
    ],
    tipsNasabah: [
      'Pastikan aplikasi yang diunduh resmi: “wondr by BNI” oleh PT Bank Negara Indonesia (Persero) Tbk.',
      'Siapkan e-KTP fisik (atau aplikasi IKD), nomor HP aktif, dan alamat email aktif.',
    ],
    faqs: [
      {
        q: 'Apakah harus datang ke CS untuk buka rekening?',
        a: 'Tidak perlu. Seluruh proses dari daftar sampai rekening & kartu debit virtual aktif dilakukan mandiri di aplikasi wondr by BNI.',
      },
      {
        q: 'Bisa pilih bahasa Inggris?',
        a: 'Bisa, cukup geser tombol toggle ID di pojok kanan atas.',
      },
    ],
    highlightAction: 'Ketuk “Mulai Sekarang”',
  },
  {
    id: '02_onboarding_wondrz',
    number: '02',
    shortTitle: 'Slide Intro wondrZ',
    title: 'Slide Onboarding Fitur wondr',
    phase: 'persiapan',
    videoTimestamp: '0:16',
    videoRefImage: '02_onboarding_wondrz.png',
    scriptSatpam:
      '“Di halaman awal juga ada beberapa slide info fitur wondr, termasuk wondrZ untuk pendampingan finansial anak. Kapan saja siap, Bapak/Ibu langsung tekan Mulai Sekarang di bagian bawah.”',
    actionsOnScreen: [
      'Slide ini otomatis berganti dengan slide pertama (atau bisa diklik di progress bar atas).',
      'Ketuk tombol “Mulai Sekarang” untuk lanjut ke Syarat & Ketentuan.',
    ],
    tipsNasabah: [
      'Nasabah tidak wajib menunggu semua slide selesai, tombol “Mulai Sekarang” langsung aktif.',
    ],
    faqs: [
      {
        q: 'Apakah fitur anak (wondrZ) wajib diaktifkan saat daftar?',
        a: 'Tidak wajib, ini hanya info fitur unggulan yang bisa digunakan setelah punya akun wondr.',
      },
    ],
    highlightAction: 'Ketuk “Mulai Sekarang”',
  },
  {
    id: '03_syarat_ketentuan_atas',
    number: '03',
    shortTitle: 'Syarat & Ketentuan',
    title: 'Baca Syarat & Ketentuan Penggunaan',
    phase: 'persiapan',
    videoTimestamp: '0:18',
    videoRefImage: '03_syarat_ketentuan_atas.png',
    scriptSatpam:
      '“Di halaman Syarat dan Ketentuan ini, Bapak/Ibu silakan gulir ke paling bawah, atau lebih cepat tinggal tekan tombol panah bulat warna hitam di kanan bawah.”',
    actionsOnScreen: [
      'Scroll halaman ke bagian paling bawah, atau ketuk tombol bulat hitam panah bawah (↓) di pojok kanan bawah.',
    ],
    tipsNasabah: [
      'Tombol “Saya Setuju” baru muncul setelah halaman digulir sampai paling bawah.',
    ],
    faqs: [
      {
        q: 'Kenapa tombol setujunya tidak kelihatan?',
        a: 'Harus di-scroll dulu sampai paling bawah, atau langsung tekan ikon panah hitam (↓) agar otomatis turun ke bawah.',
      },
    ],
    highlightAction: 'Ketuk panah bawah (↓) untuk scroll',
  },
  {
    id: '04_syarat_ketentuan_setuju',
    number: '04',
    shortTitle: 'Centang Persetujuan',
    title: 'Centang Persetujuan & Saya Setuju',
    phase: 'persiapan',
    videoTimestamp: '0:21',
    videoRefImage: '04_syarat_ketentuan_setuju.png',
    scriptSatpam:
      '“Setelah sampai bawah, silakan centang kotak persetujuan Syarat & Ketentuan. Yang paling atas wajib dicentang, dua di bawahnya untuk info promo. Setelah itu klik Saya Setuju.”',
    actionsOnScreen: [
      'Centang kotak pertama (Wajib — Pemberitahuan Privasi & S&K).',
      'Centang kotak ke-2 & ke-3 jika bersedia menerima info promo BNI/Mitra.',
      'Ketuk tombol “Saya Setuju”.',
    ],
    tipsNasabah: [
      'Jika ada kendala privasi/akun, BNI Call 24 jam tersedia di 1500046 atau bnicall@bni.co.id.',
    ],
    faqs: [
      {
        q: 'Apakah ketiga kotak wajib dicentang semua?',
        a: 'Kotak pertama wajib dicentang agar tombol “Saya Setuju” aktif. Kotak ke-2 dan ke-3 terkait penawaran promosi bersifat opsional sesuai preferensi nasabah.',
      },
    ],
    highlightAction: 'Centang kotak lalu ketuk “Saya Setuju”',
  },
  {
    id: '05_isi_nama_panggilan',
    number: '05',
    shortTitle: 'Nama Panggilan',
    title: 'Masukkan Nama Panggilan',
    phase: 'registrasi',
    videoTimestamp: '0:24',
    videoRefImage: '05_isi_nama_panggilan.png',
    scriptSatpam:
      '“Sekarang masukkan nama panggilan Bapak/Ibu yang ingin ditampilkan di aplikasi. Kalau ada kode referral dari petugas atau promo cabang, bisa klik tombol Punya kode referral/promo di kanan atas.”',
    actionsOnScreen: [
      'Ketik nama panggilan di kolom “Nama panggilan”.',
      '(Opsional) Ketuk chip “Punya kode referral/promo?” di kanan atas jika ada kode referral.',
      'Ketuk tombol “Lanjut”.',
    ],
    tipsNasabah: [
      'Nama panggilan boleh nama akrab (bukan nama lengkap KTP; nama sesuai KTP akan terbaca saat scan e-KTP).',
    ],
    faqs: [
      {
        q: 'Kalau tidak punya kode referral bagaimana?',
        a: 'Langsung lewati saja, isi nama panggilan lalu klik “Lanjut”.',
      },
    ],
    highlightAction: 'Isi nama panggilan lalu ketuk “Lanjut”',
  },
  {
    id: '06_popup_kode_referral',
    number: '06',
    shortTitle: 'Popup Kode Referral',
    title: 'Masukkan Kode Referral / Promo (Opsional)',
    phase: 'registrasi',
    videoTimestamp: '0:30',
    videoRefImage: '06_popup_kode_referral.png',
    scriptSatpam:
      '“Kalau Bapak/Ibu punya kode referral atau promo cabang, ketik kodenya di sini dan nomor HP pemberi referral jika diminta, lalu klik Pakai Kode. Jika tidak ada, cukup tekan tanda silang (×).”',
    actionsOnScreen: [
      'Isi kolom “Kode referral/promo” (maksimal 20 karakter, contoh: wondr2025).',
      'Isi “Nomor HP pemberi referral” jika diminta.',
      'Ketuk “Pakai Kode” atau ketuk tombol silang (×) untuk kembali.',
    ],
    tipsNasabah: [
      'Pastikan nomor HP yang dimasukkan benar milik pemberi kode referral.',
    ],
    faqs: [
      {
        q: 'Apakah bisa daftar tanpa kode referral?',
        a: 'Bisa banget, kode referral sepenuhnya opsional.',
      },
    ],
    highlightAction: 'Ketuk “Pakai Kode” atau tutup (×)',
  },
  {
    id: '07_isi_nomor_hp',
    number: '07',
    shortTitle: 'Isi Nomor HP',
    title: 'Registrasi Nomor Handphone Aktif',
    phase: 'registrasi',
    videoTimestamp: '0:37',
    videoRefImage: '07_isi_nomor_hp.png',
    scriptSatpam:
      '“Masukkan nomor HP yang aktif di HP ini ya Pak/Bu, tanpa angka 0 di depan karena sudah ada +62. Kalau pakai nomor luar negeri juga bisa, tinggal ubah kode negara +62 di sebelah kiri.”',
    actionsOnScreen: [
      'Pilih kode negara (default +62 Indonesia; mendukung nomor luar negeri).',
      'Ketik nomor HP aktif (tanpa angka 0 di depan, misal 812345678).',
      'Ketuk tombol “Lanjut”.',
    ],
    tipsNasabah: [
      'Gunakan nomor yang terpasang di HP tersebut dan punya pulsa SMS / WhatsApp aktif.',
      'Jika sudah pernah jadi nasabah BNI, gunakan nomor yang terdaftar di BNI.',
    ],
    faqs: [
      {
        q: 'Bisa pakai nomor HP luar negeri?',
        a: 'Bisa! Ketuk dropdown bendera +62 untuk memilih kode negara lain.',
      },
      {
        q: 'Perlu mengetik angka 0 di awal?',
        a: 'Tidak perlu, langsung mulai dari angka 8 (misalnya 812xxxx).',
      },
    ],
    highlightAction: 'Isi nomor HP lalu ketuk “Lanjut”',
  },
  {
    id: '08_pilih_metode_otp',
    number: '08',
    shortTitle: 'Pilih Metode OTP',
    title: 'Pilih Pengiriman OTP (SMS / WhatsApp)',
    phase: 'registrasi',
    videoTimestamp: '0:40',
    videoRefImage: '08_pilih_metode_otp.png',
    scriptSatpam:
      '“Silakan pilih mau terima kode OTP lewat SMS atau WhatsApp. Kalau pilih SMS pastikan ada pulsa reguler ya Pak/Bu; kalau tidak ada pulsa, bisa pilih WhatsApp.”',
    actionsOnScreen: [
      'Ketuk “SMS” (berlabel Pilihan wondr — membutuhkan pulsa reguler), atau',
      'Ketuk “Whatsapp” jika nomor aktif di WhatsApp.',
    ],
    tipsNasabah: [
      'Pastikan sinyal stabil dan nomor tidak sedang memblokir pesan bisnis/OTP.',
    ],
    faqs: [
      {
        q: 'SMS dikenakan biaya pulsa tidak?',
        a: 'Ya, sesuai keterangan di layar pengiriman SMS akan dikenakan biaya pulsa operator. Alternatifnya bisa pilih WhatsApp.',
      },
    ],
    highlightAction: 'Pilih “SMS” atau “Whatsapp”',
  },
  {
    id: '09_masukkan_kode_otp',
    number: '09',
    shortTitle: 'Masukkan OTP 6 Digit',
    title: 'Masukkan Kode OTP 6 Digit',
    phase: 'registrasi',
    videoTimestamp: '0:45',
    videoRefImage: '09_masukkan_kode_otp.png',
    scriptSatpam:
      '“Sekarang cek SMS atau WhatsApp yang masuk, lalu masukkan 6 angka kode OTP-nya di sini. Jangan pernah bagikan kode OTP ke siapa pun ya Pak/Bu, termasuk petugas.”',
    actionsOnScreen: [
      'Masukkan 6 digit OTP lewat numpad (atau tap saran otomatis di atas keyboard).',
      'Jika belum masuk, ketuk “SMS” atau “Whatsapp” di bagian Kirim ulang kode (maks. 3 kali).',
    ],
    tipsNasabah: [
      'Kode OTP bersifat rahasia — ingatkan nasabah agar tidak memberitahukan OTP kepada siapa pun.',
    ],
    faqs: [
      {
        q: 'OTP belum masuk juga, bagaimana?',
        a: 'Tunggu beberapa detik lalu klik opsi “Kirim ulang kode” dan coba ganti jalur antara SMS atau WhatsApp.',
      },
    ],
    highlightAction: 'Tap saran OTP “384646” atau ketik 6 digit',
  },
  {
    id: '10_verifikasi_identitas_ektp_ikd',
    number: '10',
    shortTitle: 'Verifikasi e-KTP / IKD',
    title: 'Pilih Verifikasi Identitas (e-KTP atau IKD)',
    phase: 'kyc',
    videoTimestamp: '0:47',
    videoRefImage: '10_verifikasi_identitas_ektp_ikd.png',
    scriptSatpam:
      '“Tahap berikutnya verifikasi identitas. Kalau membawa e-KTP fisik yang masih jelas, klik Lanjut untuk foto KTP. Kalau punya aplikasi IKD (Identitas Kependudukan Digital), bisa pilih tombol bawah.”',
    actionsOnScreen: [
      'Ketuk “Lanjut” untuk memfoto e-KTP fisik.',
      'Atau ketuk “Pakai Identitas Kependudukan Digital” jika memakai IKD.',
    ],
    tipsNasabah: [
      'Arahkan nasabah ke area lobby yang terang dan tidak silau agar hasil scan KTP langsung terbaca.',
      'Pastikan e-KTP tidak buram, terkelupas, atau tertutup pantulan lampu.',
    ],
    faqs: [
      {
        q: 'KTP saya buram/rusak, bisa tetap daftar?',
        a: 'Jika sudah aktivasi IKD di aplikasi Identitas Kependudukan Digital Dukcapil, gunakan tombol “Pakai Identitas Kependudukan Digital”.',
      },
    ],
    highlightAction: 'Ketuk “Lanjut” untuk scan e-KTP',
  },
  {
    id: '11_ambil_foto_ektp',
    number: '11',
    shortTitle: 'Foto e-KTP',
    title: 'Ambil Foto e-KTP Sesuai Area Panduan',
    phase: 'kyc',
    videoTimestamp: '0:56',
    videoRefImage: '11_ambil_foto_ektp.png',
    scriptSatpam:
      '“Posisikan e-KTP pas di dalam kotak panduan di layar, pastikan semua tulisan dan foto terlihat jelas dan tidak goyang, lalu tekan tombol Ambil Foto.”',
    actionsOnScreen: [
      'Sejajarkan fisik e-KTP tepat di dalam bingkai panduan kamera.',
      'Ketuk tombol “Ambil Foto”.',
    ],
    tipsNasabah: [
      'Letakkan e-KTP di atas meja/bidang datar berwarna gelap agar fokus kamera cepat terkunci.',
      'Hindari pantulan lampu tepat di atas tulisan NIK.',
    ],
    faqs: [
      {
        q: 'Boleh pakai fotokopi atau foto KTP dari HP lain?',
        a: 'Tidak boleh. Harus menggunakan e-KTP fisik asli (atau jalur resmi IKD).',
      },
    ],
    highlightAction: 'Ketuk “Ambil Foto”',
  },
  {
    id: '12_verifikasi_data_ektp',
    number: '12',
    shortTitle: 'Cek Data e-KTP',
    title: 'Periksa Kesesuaian Data Hasil Scan e-KTP',
    phase: 'kyc',
    videoTimestamp: '1:00',
    videoRefImage: '12_verifikasi_data_ektp.png',
    scriptSatpam:
      '“Cek dulu hasil pembacaan KTP-nya ya Pak/Bu: pastikan NIK, Nama Lengkap, dan Tanggal Lahir sudah persis sama dengan e-KTP. Jika fotonya buram bisa klik ikon kamera untuk foto ulang, kalau sudah benar klik Lanjut.”',
    actionsOnScreen: [
      'Cocokkan NIK (16 digit), Nama lengkap sesuai KTP, dan Tanggal lahir (Tanggal/Bulan/Tahun).',
      'Jika ada salah baca huruf/angka, perbaiki di kolom atau tekan ikon kamera untuk foto ulang.',
      'Ketuk tombol “Lanjut”.',
    ],
    tipsNasabah: [
      'Kesalahan 1 digit NIK atau tanggal lahir bisa menyebabkan verifikasi Dukcapil gagal.',
    ],
    faqs: [
      {
        q: 'Kalau hasil baca otomatis salah 1 huruf bisa diedit?',
        a: 'Bisa langsung diedit di kolomnya, atau foto ulang jika gambar KTP terlalu buram.',
      },
    ],
    highlightAction: 'Pastikan data sesuai lalu ketuk “Lanjut”',
  },
  {
    id: '13_verifikasi_wajah_panduan',
    number: '13',
    shortTitle: 'Panduan Verifikasi Wajah',
    title: 'Persiapan Verifikasi Wajah (Liveness)',
    phase: 'kyc',
    videoTimestamp: '1:12',
    videoRefImage: '13_verifikasi_wajah_panduan.png',
    scriptSatpam:
      '“Sekarang verifikasi wajah ya Pak/Bu. Mohon lepas dulu masker, topi, atau kacamata berbingkai tebal, dan pastikan cahaya menghadap wajah agar terlihat jelas.”',
    actionsOnScreen: [
      'Baca 3 panduan singkat: tempat terang, lepas aksesori wajah, ikuti panduan layar.',
      'Ketuk tombol “Lanjut” untuk membuka kamera depan.',
    ],
    tipsNasabah: [
      'Hindari berdiri membelakangi jendela terang (backlight) supaya wajah tidak gelap.',
    ],
    faqs: [
      {
        q: 'Apakah kacamata minus harus dilepas?',
        a: 'Terutama kacamata frame tebal atau yang memantulkan cahaya sebaiknya dilepas sebentar saat scan wajah.',
      },
    ],
    highlightAction: 'Ketuk “Lanjut” untuk mulai scan wajah',
  },
  {
    id: '14_verifikasi_wajah_kamera',
    number: '14',
    shortTitle: 'Kamera Verifikasi Wajah',
    title: 'Ikuti Instruksi Verifikasi Wajah di Layar',
    phase: 'kyc',
    videoTimestamp: '1:16',
    videoRefImage: '14_verifikasi_wajah_kamera.png',
    scriptSatpam:
      '“Posisikan seluruh wajah di dalam lingkaran, lalu ikuti instruksi di layar misalnya ‘Kedipin matamu’. Tunggu sampai garis melingkar hijau penuh dan proses selesai.”',
    actionsOnScreen: [
      'Posisikan wajah lurus menghadap kamera di dalam lingkaran.',
      'Ikuti instruksi liveness (misal: kedipkan mata).',
      'Pada simulasi ini, ketuk tombol “Simulasikan Kedip” untuk melihat proses verifikasi.',
    ],
    tipsNasabah: [
      'Pegang HP sejajar dengan mata dan tidak terlalu goyang.',
    ],
    faqs: [
      {
        q: 'Kenapa verifikasi wajah gagal terus?',
        a: 'Biasanya karena kurang cahaya, ada pantulan di kacamata, atau gerakan terlalu cepat. Pindah ke tempat lebih terang dan ulangi perlahan.',
      },
    ],
    highlightAction: 'Ketuk “Simulasikan Kedip” pada layar',
  },
  {
    id: '15_buat_password_login',
    number: '15',
    shortTitle: 'Buat Password Login',
    title: 'Buat Password Login wondr',
    phase: 'keamanan',
    videoTimestamp: '1:26',
    videoRefImage: '15_buat_password_login.png',
    scriptSatpam:
      '“Sekarang buat password untuk masuk ke aplikasi wondr. Panjangnya 8 sampai 12 karakter, harus ada angka, huruf besar & kecil, serta karakter spesial seperti @ atau #. Pastikan keempat centang hijau menyala.”',
    actionsOnScreen: [
      'Ketik password di kolom “Password” sampai semua 4 kriteria bercentang hijau.',
      'Ketik ulang password yang sama di “Konfirmasi password”.',
      'Ketuk tombol “Lanjut”.',
    ],
    tipsNasabah: [
      'Ingatkan nasabah menjaga kerahasiaan password dan tidak memakai tanggal lahir.',
      'Gunakan ikon mata (👁) hanya jika perlu mengecek ketikan di tempat privat.',
    ],
    faqs: [
      {
        q: 'Kenapa tombol Lanjut belum bisa diklik?',
        a: 'Cek 4 syarat: harus 8–12 karakter (tidak boleh lebih dari 12!), wajib ada huruf besar, huruf kecil, angka, dan simbol khusus, serta Konfirmasi password harus sama persis.',
      },
    ],
    highlightAction: 'Pastikan 4 syarat centang hijau lalu ketuk “Lanjut”',
  },
  {
    id: '16_buat_pin_wondr',
    number: '16',
    shortTitle: 'Buat PIN wondr',
    title: 'Buat PIN wondr 6 Digit',
    phase: 'keamanan',
    videoTimestamp: '1:28',
    videoRefImage: '16_buat_pin_wondr.png',
    scriptSatpam:
      '“Berikutnya buat PIN wondr 6 angka. PIN ini nanti dipakai setiap kali Bapak/Ibu bertransaksi di aplikasi, seperti transfer atau bayar QRIS. Hindari angka berurutan atau tanggal lahir ya.”',
    actionsOnScreen: [
      'Masukkan 6 angka PIN menggunakan keypad angka di layar.',
      'Setelah 6 digit terisi, layar otomatis lanjut ke langkah berikutnya.',
    ],
    tipsNasabah: [
      'Saat mendampingi, satpam sebaiknya memalingkan pandangan saat nasabah mengetik password dan PIN.',
    ],
    faqs: [
      {
        q: 'Apa bedanya Password Login dan PIN wondr?',
        a: 'Password dipakai untuk login/masuk ke aplikasi, sedangkan PIN wondr 6 digit dipakai untuk otorisasi setiap transaksi finansial.',
      },
    ],
    highlightAction: 'Ketik 6 angka PIN di numpad',
  },
  {
    id: '17_isi_alamat_email',
    number: '17',
    shortTitle: 'Daftarkan Email',
    title: 'Isi Alamat Email Aktif',
    phase: 'keamanan',
    videoTimestamp: '1:36',
    videoRefImage: '17_isi_alamat_email.png',
    scriptSatpam:
      '“Masukkan alamat email aktif yang sehari-hari dipakai ya Pak/Bu. Email ini penting untuk menerima bukti transaksi, detail pembukaan rekening, dan notifikasi keamanan.”',
    actionsOnScreen: [
      'Ketik alamat email aktif yang benar (contoh: nama@gmail.com).',
      'Ketuk tombol “Lanjut”.',
    ],
    tipsNasabah: [
      'Pastikan tidak ada salah ketik domain seperti “@gmail.com” agar bukti pembukaan rekening langsung diterima.',
    ],
    faqs: [
      {
        q: 'Bagaimana kalau nasabah lupa alamat emailnya?',
        a: 'Bisa dicek dulu di aplikasi Gmail / pengaturan akun Google di HP nasabah.',
      },
    ],
    highlightAction: 'Isi email lalu ketuk “Lanjut”',
  },
  {
    id: '18_pilih_tabungan_multicurrency',
    number: '18',
    shortTitle: 'Tabungan: Multicurrency',
    title: 'Pilih Jenis Tabungan — wondr multicurrency',
    phase: 'tabungan',
    videoTimestamp: '1:42',
    videoRefImage: '18_pilih_tabungan_multicurrency.png',
    scriptSatpam:
      '“Sekarang pilih jenis rekening yang sesuai kebutuhan. Pertama ada wondr multicurrency (Pilihan wondr): bebas saldo minimum, biaya admin gratis, dan bisa transaksi berbagai mata uang di dalam maupun luar negeri.”',
    actionsOnScreen: [
      'Geser / klik tab produk untuk membandingkan 3 jenis tabungan (wondr multicurrency, Taplus Bisnis, TAPLUS).',
      'Centang kotak persetujuan Syarat & Ketentuan produk.',
      'Ketuk “Pilih Tabungan & Lanjut”.',
    ],
    tipsNasabah: [
      'wondr multicurrency cocok untuk transaksi harian maupun luar negeri — bebas saldo minimum & gratis biaya admin.',
    ],
    faqs: [
      {
        q: 'Mana yang biaya adminnya gratis?',
        a: 'wondr multicurrency: bebas saldo minimum & biaya admin Gratis.',
      },
    ],
    highlightAction: 'Centang S&K produk lalu ketuk “Pilih Tabungan & Lanjut”',
  },
  {
    id: '19_pilih_tabungan_taplus_bisnis',
    number: '19',
    shortTitle: 'Tabungan: Taplus Bisnis',
    title: 'Pilih Jenis Tabungan — Taplus Bisnis',
    phase: 'tabungan',
    videoTimestamp: '1:44',
    videoRefImage: '19_pilih_tabungan_taplus_bisnis.png',
    scriptSatpam:
      '“Opsi kedua adalah Taplus Bisnis, cocok untuk pelaku usaha. Bebas saldo minimum, biaya admin Rp10.000/bulan, dapat Mastercard Gold serta dukungan fasilitas QRIS & EDC BNI.”',
    actionsOnScreen: [
      'Tunjukkan detail saldo minimum & biaya admin Taplus Bisnis kepada nasabah.',
      'Ketuk “Pilih Tabungan & Lanjut” jika ingin memilih Taplus Bisnis, atau geser ke TAPLUS.',
    ],
    tipsNasabah: [
      'Cocok untuk nasabah UMKM / pemilik toko yang ingin memisahkan rekening usaha.',
    ],
    faqs: [
      {
        q: 'Berapa biaya admin Taplus Bisnis?',
        a: 'Rp10.000 per bulan, dengan ketentuan bebas saldo minimum.',
      },
    ],
    highlightAction: 'Ketuk “Pilih Tabungan & Lanjut” atau geser ke TAPLUS',
  },
  {
    id: '20_pilih_tabungan_taplus',
    number: '20',
    shortTitle: 'Tabungan: TAPLUS',
    title: 'Pilih Jenis Tabungan — BNI TAPLUS',
    phase: 'tabungan',
    videoTimestamp: '1:46',
    videoRefImage: '20_pilih_tabungan_taplus.png',
    scriptSatpam:
      '“Opsi ketiga adalah BNI TAPLUS untuk transaksi sehari-hari: saldo minimum Rp150.000, biaya admin Rp11.000/bulan, dan dapat kartu debit Mastercard Gold serta akses semua channel e-banking.”',
    actionsOnScreen: [
      'Periksa rincian TAPLUS (Saldo min Rp150.000, Admin Rp11.000/bulan).',
      'Ketuk tombol “Lanjut” untuk memilih TAPLUS.',
    ],
    tipsNasabah: [
      'Di video tutorial resmi BNI, contoh rekening yang dipilih untuk dilanjutkan adalah TAPLUS.',
    ],
    faqs: [
      {
        q: 'Apa beda TAPLUS dan wondr multicurrency?',
        a: 'TAPLUS (saldo min Rp150.000, admin Rp11.000/bln) fokus transaksi Rupiah reguler; wondr multicurrency (bebas saldo min, admin Gratis) mendukung banyak mata uang.',
      },
    ],
    highlightAction: 'Ketuk “Lanjut” untuk pilih TAPLUS',
  },
  {
    id: '21_isi_data_personal',
    number: '21',
    shortTitle: 'Isi Data Personal',
    title: 'Lengkapi Data Personal Sesuai e-KTP/IKD',
    phase: 'tabungan',
    videoTimestamp: '1:52',
    videoRefImage: '21_isi_data_personal.png',
    scriptSatpam:
      '“Lengkapi data diri sesuai e-KTP ya Pak/Bu: Tempat Lahir, Jenis Kelamin, Agama, Status Perkawinan, Kewarganegaraan, dan Kota/Kabupaten penerbit e-KTP, lalu klik Lanjut.”',
    actionsOnScreen: [
      'Isi / periksa 6 kolom data personal (Tempat Lahir, Jenis Kelamin, Agama, Status Perkawinan, Kewarganegaraan, Kota penerbit e-KTP).',
      'Ketuk tombol “Lanjut”.',
    ],
    tipsNasabah: [
      'Kota/kabupaten penerbit e-KTP bisa dilihat di bagian atas atau kanan bawah dekat tanda tangan pada kartu e-KTP.',
    ],
    faqs: [
      {
        q: 'Kota penerbit e-KTP itu yang mana?',
        a: 'Kota/Kabupaten yang tertera di bagian header atas KTP (atau di atas tanggal pembuatan KTP di bawah pas foto).',
      },
    ],
    highlightAction: 'Lengkapi form lalu ketuk “Lanjut”',
  },
  {
    id: '22_konfirmasi_ringkasan_data',
    number: '22',
    shortTitle: 'Ringkasan Data',
    title: 'Cek & Konfirmasi Seluruh Data',
    phase: 'tabungan',
    videoTimestamp: '1:56',
    videoRefImage: '22_konfirmasi_ringkasan_data.png',
    scriptSatpam:
      '“Sebelum rekening dibuatkan, Bapak/Ibu bisa cek ulang semua data di halaman ini: jenis kartu debit virtual, data e-KTP, dan nama gadis ibu kandung. Kalau ada yang salah tinggal tekan Ubah.”',
    actionsOnScreen: [
      'Cek jenis kartu debit virtual (mis. Taplus — BNI Mastercard Debit Virtual Gold).',
      'Cek Data e-KTP/IKD dan Nama gadis ibu kandung (ketuk “Ubah” jika perlu koreksi).',
      'Ketuk tombol “Lanjut”.',
    ],
    tipsNasabah: [
      'Pastikan Nama Gadis Ibu Kandung sesuai akta/KK karena sering dipakai untuk verifikasi keamanan perbankan.',
    ],
    faqs: [
      {
        q: 'Bisa ganti jenis tabungan di tahap ini?',
        a: 'Bisa! Tinggal ketuk tombol “Ubah” di kanan kotak Jenis kartu debit virtual kamu.',
      },
    ],
    highlightAction: 'Periksa ringkasan lalu ketuk “Lanjut”',
  },
  {
    id: '23_tanda_tangan_digital',
    number: '23',
    shortTitle: 'Tanda Tangan',
    title: 'Konfirmasi dengan Tanda Tangan Digital',
    phase: 'tabungan',
    videoTimestamp: '2:06',
    videoRefImage: '23_tanda_tangan_digital.png',
    scriptSatpam:
      '“Sekarang silakan tanda tangan langsung di kotak putih layar HP sesuai tanda tangan di e-KTP Bapak/Ibu. Kalau kurang rapi bisa hapus pakai tombol tong sampah hitam, lalu klik Lanjut.”',
    actionsOnScreen: [
      'Goreskan tanda tangan di kanvas layar (di simulasi ini bisa digambar langsung atau klik “Isi TTD Contoh”).',
      'Ketuk tombol ikon tempat sampah hitam jika ingin mengulang.',
      'Ketuk tombol “Lanjut”.',
    ],
    tipsNasabah: [
      'Usahakan tanda tangan semirip mungkin dengan tanda tangan pada e-KTP.',
    ],
    faqs: [
      {
        q: 'Tanda tangan di layar HP agak beda sedikit tidak apa-apa?',
        a: 'Tidak masalah selama bentuk dasarnya sesuai dengan e-KTP; jika terlalu melenceng bisa klik ikon hapus lalu ulangi.',
      },
    ],
    highlightAction: 'Tanda tangan di kotak lalu ketuk “Lanjut”',
  },
  {
    id: '24_rekening_dan_debit_jadi',
    number: '24',
    shortTitle: 'Rekening & Debit Jadi',
    title: 'Rekening & Kartu Debit Virtual Sudah Jadi!',
    phase: 'tabungan',
    videoTimestamp: '2:10',
    videoRefImage: '24_rekening_dan_debit_jadi.png',
    scriptSatpam:
      '“Selamat Pak/Bu, rekening tabungan dan kartu debit virtualnya sudah langsung jadi! Nomor rekening bisa langsung disalin atau di-download. Selanjutnya klik Buat PIN Debit Virtual untuk mengaktifkan kartu debitnya.”',
    actionsOnScreen: [
      'Lihat detail rekening (Pemilik, Nomor debit virtual, Jenis tabungan, Nomor rekening + tombol salin, Setoran awal, Cabang pengelola).',
      '(Opsional) Ketuk “Download” untuk menyimpan bukti detail rekening.',
      'Ketuk tombol “Buat PIN Debit Virtual”.',
    ],
    tipsNasabah: [
      'Rekening langsung aktif. Nasabah bisa pakai kartu debit virtual dulu, atau cetak kartu fisik kapan saja sesuai kebutuhan di cabang/DigiCS BNI.',
    ],
    faqs: [
      {
        q: 'Apakah harus langsung cetak kartu ATM fisik sekarang?',
        a: 'Tidak harus! Bisa pakai kartu debit virtual dulu di wondr, atau langsung cetak fisik jika membutuhkan tarik tunai kartu fisik.',
      },
      {
        q: 'Apakah harus setor awal sekarang di teller?',
        a: 'Bisa setor lewat transfer dari bank lain / setor tunai ATM CRM / teller sesuai ketentuan setoran awal produk.',
      },
    ],
    highlightAction: 'Ketuk “Buat PIN Debit Virtual”',
  },
  {
    id: '25_buat_pin_debit_virtual',
    number: '25',
    shortTitle: 'PIN Debit Virtual',
    title: 'Buat PIN Kartu Debit Virtual',
    phase: 'tabungan',
    videoTimestamp: '2:16',
    videoRefImage: '26_buat_pin_debit_virtual.png',
    scriptSatpam:
      '“Langkah terakhir, buat 6 angka PIN untuk kartu debit virtual dan ketik ulang untuk konfirmasi. Ingat ya Pak/Bu, angkanya tidak boleh berulang seperti 111111 atau berurutan seperti 123456.”',
    actionsOnScreen: [
      'Masukkan 6 angka di kolom “PIN kartu debit virtual”.',
      'Masukkan ulang 6 angka yang sama di “Konfirmasi PIN kartu debit virtual”.',
      'Ketuk tombol “Simpan & Lanjut”.',
    ],
    tipsNasabah: [
      'PIN debit tidak boleh angka kembar (mis. 222222) atau berurutan (mis. 123456).',
    ],
    faqs: [
      {
        q: 'Boleh sama dengan PIN wondr?',
        a: 'Untuk keamanan maksimal disarankan berbeda, namun yang terpenting tidak boleh angka berulang atau berurutan.',
      },
    ],
    highlightAction: 'Isi & konfirmasi 6 digit PIN lalu ketuk “Lanjut”',
  },
  {
    id: '26_selesai_selamat_datang',
    number: '26',
    shortTitle: 'Selesai & Beranda',
    title: 'Selesai! Siap Bertransaksi dengan wondr',
    phase: 'tabungan',
    videoTimestamp: '2:20',
    videoRefImage: '27_selesai_selamat_datang.png',
    scriptSatpam:
      '“Selesai Pak/Bu! Detail pembukaan rekening juga sudah dikirim ke email. Silakan klik Mulai dari Beranda untuk langsung mulai nabung dan bertransaksi dengan wondr by BNI.”',
    actionsOnScreen: [
      'Ketuk tombol “Mulai dari Beranda” untuk menyelesaikan panduan.',
      'Satpam bisa klik “Ulangi Simulasi” jika ada nasabah berikutnya yang bertanya.',
    ],
    tipsNasabah: [
      'Ingatkan nasabah cek inbox email untuk menyimpan dokumen konfirmasi pembukaan rekening.',
    ],
    faqs: [
      {
        q: 'Apakah rekening langsung bisa menerima transfer masuk?',
        a: 'Ya, nomor rekening yang baru terbentuk langsung aktif dan bisa langsung menerima transfer atau setoran.',
      },
    ],
    highlightAction: 'Ketuk “Mulai dari Beranda”',
  },
];
