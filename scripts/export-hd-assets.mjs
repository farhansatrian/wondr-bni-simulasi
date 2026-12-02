import { execFile, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'assets', 'tampilan-hp-hd');
fs.mkdirSync(outDir, { recursive: true });

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 4179;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const STEP_IDS = [
  '01_onboarding_mulai_sekarang',
  '02_onboarding_wondrz',
  '03_syarat_ketentuan_atas',
  '04_syarat_ketentuan_setuju',
  '05_isi_nama_panggilan',
  '06_popup_kode_referral',
  '07_isi_nomor_hp',
  '08_pilih_metode_otp',
  '09_masukkan_kode_otp',
  '10_verifikasi_identitas_ektp_ikd',
  '11_ambil_foto_ektp',
  '12_verifikasi_data_ektp',
  '13_verifikasi_wajah_panduan',
  '14_verifikasi_wajah_kamera',
  '15_buat_password_login',
  '16_buat_pin_wondr',
  '17_isi_alamat_email',
  '18_pilih_tabungan_multicurrency',
  '19_pilih_tabungan_taplus_bisnis',
  '20_pilih_tabungan_taplus',
  '21_isi_data_personal',
  '22_konfirmasi_ringkasan_data',
  '23_tanda_tangan_digital',
  '24_rekening_dan_debit_jadi',
  '25_buat_pin_debit_virtual',
  '26_selesai_selamat_datang',
];

async function waitForServer(url, retries = 40) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // wait
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server did not start at ${url}`);
}

function captureChrome(url, outFile, width, height, scale = 2.5) {
  return new Promise((resolve, reject) => {
    const args = [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--hide-scrollbars',
      `--force-device-scale-factor=${scale}`,
      `--window-size=${width},${height}`,
      '--virtual-time-budget=2500',
      `--screenshot=${outFile}`,
      url,
    ];
    execFile(CHROME_PATH, args, { timeout: 30000 }, (err, _stdout, stderr) => {
      if (err) {
        reject(new Error(`Failed ${path.basename(outFile)}: ${stderr || err.message}`));
      } else {
        resolve();
      }
    });
  });
}

async function runPool(items, concurrency, worker) {
  let idx = 0;
  async function next() {
    while (idx < items.length) {
      const cur = items[idx++];
      await worker(cur);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, next));
}

async function main() {
  if (!fs.existsSync(CHROME_PATH)) {
    throw new Error(`Google Chrome not found at ${CHROME_PATH}`);
  }

  console.log('Starting Vite preview server...');
  const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort', '--host', '127.0.0.1'], {
    cwd: rootDir,
    stdio: 'ignore',
  });

  try {
    await waitForServer(BASE_URL);
    console.log(`Server ready at ${BASE_URL}. Exporting ${STEP_IDS.length} HD phone screens...`);

    let done = 0;
    await runPool(STEP_IDS, 4, async (stepId) => {
      const url = `${BASE_URL}/?export=hd&step=${encodeURIComponent(stepId)}`;
      const outFile = path.join(outDir, `${stepId}.png`);
      await captureChrome(url, outFile, 460, 880, 2.5);
      done++;
      console.log(`[${done}/${STEP_IDS.length}] ${stepId}.png`);
    });

    // Also export a crisp desktop 3-column overview image
    const overviewOut = path.join(rootDir, 'assets', 'preview-prototype-3kolom.png');
    await captureChrome(`${BASE_URL}/`, overviewOut, 1440, 900, 2);
    console.log('Exported desktop overview: assets/preview-prototype-3kolom.png');
  } finally {
    server.kill('SIGTERM');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
