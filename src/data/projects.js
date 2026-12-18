export const projects = [
  {
    title: 'AMDALNET',
    emoji: '🌿',
    categories: ['web', 'qa'],
    role: 'Programmer & QA Tester',
    summary:
      'Sistem informasi skala nasional milik Kementerian Lingkungan Hidup (KLH/BPLH).',
    background:
      'Proses dokumen lingkungan (AMDAL) membutuhkan sistem digital yang andal untuk banyak pengguna di tingkat nasional.',
    solution:
      'Mengembangkan dan memelihara fitur, sekaligus menguji sistem agar bug tertangkap sebelum rilis.',
    stack: ['PHP', 'MySQL / PostgreSQL', 'HTML · CSS · JS'],
    challenge:
      'Bekerja di kode skala besar dengan alur tim, dan disiplin menulis bug report.',
    links: [],
    isPrivate: true,
  },
  {
    title: 'SMART-ECU Diagnosis AI',
    emoji: '🏆',
    categories: ['ai'],
    role: 'Developer / Team Member',
    summary:
      'Diagnosis kerusakan mesin motor & mobil berbasis AI lewat analisis audio dan getaran. Juara 3 REACTOR Hackathon 2025.',
    background:
      'Mendiagnosis kerusakan mesin sering bergantung pada pengalaman mekanik dan memakan waktu.',
    solution:
      'Menganalisis suara dan getaran mesin dengan AI untuk memprediksi jenis kerusakan.',
    stack: ['AI / ML', 'Analisis audio & getaran', 'Web UI'],
    challenge:
      'Membangun prototipe dalam waktu singkat dan mempresentasikannya di depan juri.',
    links: [
      { label: 'Demo', url: '' },
      { label: 'GitHub', url: '' },
    ],
    isPrivate: false,
  },
  {
    title: 'QA Case Study: Bug Report',
    emoji: '🐞',
    categories: ['qa'],
    role: 'QA Tester',
    summary:
      'Contoh alur black-box testing dan pelaporan bug dari pengalaman di AMDALNET.',
    background: 'Bug yang lolos ke produksi merugikan pengguna dan tim.',
    solution:
      'Menyusun test case, menjalankan black-box testing, menulis bug report yang jelas, lalu retest.',
    stack: ['Black-box testing', 'Test case', 'Bug reporting'],
    challenge:
      'Menulis langkah reproduksi yang bisa diikuti developer tanpa bertanya ulang.',
    links: [],
    isPrivate: false,
  },
];
