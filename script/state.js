export const queryParams = new URLSearchParams(window.location.search);

export const DEFAULT_CONFIG = {
  NAME: 'Najillah Eka Putri, A.Md.Gz',
  SHORT_NAME: 'Najillah Eka Putri',
  TITLE_SUFFIX: 'A.Md.Gz',
  DEGREE: 'Diploma III Gizi',
  DEGREE_EN: 'Diploma III Majoring of Nutrition',
  PREDICATE: 'Cumlaude',
  CLASS_OF: '2026',
  UNIVERSITY: 'Kemenkes Poltekkes Ternate',
  UNIVERSITY_FULL: 'Politeknik Kesehatan Kementerian Kesehatan Ternate',
  DEPARTMENT: 'Jurusan Gizi',
  DATE: 'Sabtu, 13 Juni 2026',
  EVENT_ISO_DATE: '2026-06-13T13:00:00+09:00',
  TIME: '13:00 WIT – Selesai',
  ADDRESS: 'BTN Simpang Lima, Samping Mesjid Al-Muhaimin, Ternate',
  ADDRESS_MAPS: 'https://goo.gl/maps/sDkRt8N9ENucqnSb8',
  PHONE: '081362828451',
  GRADUATION_TITLE: 'Undangan Wisuda & Syukuran Kelulusan',
  QUOTE:
    'Ilmu gizi bukan sekadar menakar angka kalori, melainkan wujud pengabdian untuk merawat kehidupan, menumbuhkan harapan, dan membangun generasi yang sehat.'
};

export const DEFAULT_JOURNEY = [
  {
    phase: 'Tahap 01',
    title: 'Fondasi Ilmu Gizi & Kesehatan',
    subtitle: 'Semester I – II • Dasar Keilmuan',
    description:
      'Mempelajari anatomi fisiologi, biokimia gizi, ilmu bahan makanan, serta dasar-dasar gizi seimbang sebagai pijakan awal menjadi tenaga kesehatan.',
    tags: ['Anatomi Fisiologi', 'Ilmu Gizi Dasar', 'Ilmu Bahan Makanan', 'Biokimia Gizi']
  },
  {
    phase: 'Tahap 02',
    title: 'Laboratorium, Kuliner & Dietetik',
    subtitle: 'Semester III – IV • Praktikum Terapan',
    description:
      'Mengasah keterampilan penyusunan menu diet, penilaian status gizi, konseling gizi, hingga manajemen sistem penyelenggaraan makanan institusi.',
    tags: ['Dietetik Dasar & Lanjut', 'Penilaian Status Gizi', 'Ilmu Gizi Kuliner', 'Konseling Gizi']
  },
  {
    phase: 'Tahap 03',
    title: 'Pengabdian & Praktik Kerja Lapangan',
    subtitle: 'Semester V • Gizi Klinik, MSPM & Masyarakat',
    description:
      'Terjun langsung mendampingi pasien di rumah sakit, mengelola penyelenggaraan makanan institusi, serta mengedukasi gizi seimbang dan pencegahan stunting di masyarakat.',
    tags: ['PKL Gizi Klinik', 'PKL MSPM', 'PKL Gizi Masyarakat', 'Edukasi Gizi']
  },
  {
    phase: 'Tahap 04',
    title: 'Karya Tulis Ilmiah, Yudisium & Wisuda',
    subtitle: 'Semester VI • Resmi Menyandang A.Md.Gz',
    description:
      'Menuntaskan Karya Tulis Ilmiah (KTI), Ujian Akhir Program (UAP), dan menorehkan pencapaian membanggakan dengan predikat Cumlaude di Kemenkes Poltekkes Ternate.',
    tags: ['Karya Tulis Ilmiah', 'Ujian Akhir Program', 'Yudisium', 'Cumlaude 2026']
  }
];

export const DEFAULT_CONTENT = {
  pillars: [
    {
      code: '01',
      group: 'Zat Tenaga',
      title: 'Semangat & Daya Juang',
      meaning:
        'Seperti karbohidrat yang memberi energi di setiap langkah, semangat pantang menyerah menjadi bahan bakar melewati setiap praktikum, dinas lapangan, dan penyusunan KTI.'
    },
    {
      code: '02',
      group: 'Zat Pembangun',
      title: 'Ilmu & Integritas',
      meaning:
        'Layaknya protein yang membangun sel kehidupan, ilmu gizi klinis dan masyarakat membentuk karakter tenaga kesehatan yang amanah, empatik, dan profesional.'
    },
    {
      code: '03',
      group: 'Zat Pengatur',
      title: 'Keseimbangan & Pengabdian',
      meaning:
        'Bagaikan vitamin dan mineral yang menjaga harmoni tubuh, doa orang tua, kerja keras, dan ketulusan mengabdi menjaga langkah tetap seimbang dan penuh berkah.'
    }
  ],
  gallery: [
    {
      src: './assets/images/5.jpeg',
      alt: 'Najillah Eka Putri, A.Md.Gz dengan selempang Cumlaude Kemenkes Poltekkes Ternate',
      caption: 'Resmi Menyandang Gelar A.Md.Gz',
      subcaption: 'Cumlaude • Diploma III Gizi • Class of 2026',
      position: 'center 32%'
    },
    {
      src: './assets/images/1.jpeg',
      alt: 'Najillah Eka Putri memegang buket bunga di senja hari',
      caption: 'Senyum Penuh Rasa Syukur',
      subcaption: 'Bunga ucapan dan doa terbaik di hari bahagia',
      position: 'center 30%'
    },
    {
      src: './assets/images/4.jpeg',
      alt: 'Potret anggun Najillah Eka Putri dengan selempang kelulusan',
      caption: 'Langkah Baru Ahli Madya Gizi',
      subcaption: 'Siap mengabdi untuk kesehatan masyarakat',
      position: 'center 28%'
    },
    {
      src: './assets/images/3.jpeg',
      alt: 'Najillah Eka Putri duduk santai bersama buket bunga kelulusan',
      caption: 'Elegan & Percaya Diri',
      subcaption: 'Menutup satu bab perjuangan dengan indah',
      position: 'center 68%'
    },
    {
      src: './assets/images/2.jpeg',
      alt: 'Najillah Eka Putri bersama banner The Trio Vibe Officially A.Md.Gz',
      caption: 'The Trio Vibe — Officially A.Md.Gz',
      subcaption: 'Kenangan hangat bersama sahabat seperjuangan D-III Gizi',
      position: 'center 36%'
    },
    {
      src: './assets/images/main.jpeg',
      alt: 'Poster Happy Graduation Najillah Eka Putri, A.Md.Gz',
      caption: 'Happy Graduation',
      subcaption: 'Najillah Eka Putri, A.Md.Gz — Kemenkes Poltekkes Ternate',
      position: 'center top'
    }
  ]
};

export const state = {
  guestName: 'Tamu Undangan Terhormat',
  guestInfo: null,
  config: { ...DEFAULT_CONFIG },
  guests: [],
  commandResponses: { ...DEFAULT_CONTENT },
  bootLinesConfig: [...DEFAULT_JOURNEY],
  backgroundAudio: null,
  isMusicPlaying: false,
  isOpened: false,
  lightboxIndex: 0
};
