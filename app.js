/* ============================================================================
   BudgetMakan — Platform Penghematan Makanan Gaya Agoda (Pure Vanilla JS)
   ============================================================================ */

(function () {
  'use strict';

  const STORAGE_KEY = 'budgetmakan_state_v1';

  // --------------------------------------------------------------------------
  // 1. DATA LOKASI & MENU RESTORAN LOKAL (SEKITAR CILACAP — KURASI GOOGLE MAPS)
  // --------------------------------------------------------------------------
  const PRESET_LOCATIONS = [
    { id: 'cilacap-tengah', label: 'Sekitar Cilacap Tengah', shortName: 'Cilacap Tengah', lat: -7.7176, lng: 109.0124 },
    { id: 'alun-alun', label: 'Sekitar Alun-Alun Cilacap', shortName: 'Alun-Alun', lat: -7.7279, lng: 109.0095 },
    { id: 'pnc', label: 'Area Politeknik Negeri Cilacap', shortName: 'Area PNC', lat: -7.7175, lng: 109.0195 },
    { id: 'rsud-cilacap', label: 'Area RSUD & Sidanegara', shortName: 'Sidanegara', lat: -7.6986, lng: 109.0232 },
    { id: 'cilacap-selatan', label: 'Sekitar Cilacap Selatan & Teluk Penyu', shortName: 'Cilacap Selatan', lat: -7.7345, lng: 109.0155 },
    { id: 'cilacap-utara', label: 'Sekitar Cilacap Utara', shortName: 'Cilacap Utara', lat: -7.6945, lng: 109.0275 },
  ];

  const RESTAURANTS = [
    {
      id: 'r1',
      name: 'Warteg Bahari S. Parman',
      category: 'Warteg & Masakan Rumah',
      rating: 4.8,
      reviews: 214,
      isOpen: true,
      openHours: '06:00 - 22:00',
      address: 'Jl. S. Parman No. 42, Sidanegara, Cilacap',
      lat: -7.7192,
      lng: 109.0156,
      image: 'assets/images/warteg.jpg',
      menus: [
        { id: 'm1', name: 'Nasi Telur Dadar + Orek Tempe + Sayur', price: 10000, slots: ['pagi', 'siang', 'malam'] },
        { id: 'm2', name: 'Paket Kenyang Tongkol Balado + Sayur', price: 12000, slots: ['siang', 'malam'] },
        { id: 'm3', name: 'Nasi Ayam Goreng Serundeng + Lalapan', price: 14000, slots: ['siang', 'malam'] },
      ],
    },
    {
      id: 'r2',
      name: 'Ayam Geprek Mas Bro',
      category: 'Ayam & Geprek',
      rating: 4.7,
      reviews: 189,
      isOpen: true,
      openHours: '10:00 - 22:30',
      address: 'Jl. Gatot Subroto No. 18, Cilacap',
      lat: -7.7145,
      lng: 109.0102,
      image: 'assets/images/geprek.jpg',
      menus: [
        { id: 'm4', name: 'Paket Geprek Hemat (Nasi + Ayam + Es Teh)', price: 12000, slots: ['siang', 'malam'] },
        { id: 'm5', name: 'Ayam Geprek Sambal Matah', price: 15000, slots: ['siang', 'malam'] },
        { id: 'm6', name: 'Paket Double Crispy + Nasi', price: 18000, slots: ['siang', 'malam'] },
      ],
    },
    {
      id: 'r3',
      name: 'Soto Ayam Lamongan Bu Siti',
      category: 'Soto & Kuah Hangat',
      rating: 4.9,
      reviews: 312,
      isOpen: true,
      openHours: '06:30 - 15:30',
      address: 'Jl. Perintis Kemerdekaan No. 9, Cilacap',
      lat: -7.7161,
      lng: 109.0185,
      image: 'assets/images/soto.jpg',
      menus: [
        { id: 'm7', name: 'Soto Ayam Pisah Nasi (Porsi Mahasiswa)', price: 11000, slots: ['pagi', 'siang'] },
        { id: 'm8', name: 'Soto Ayam Komplit + Telur + Koya', price: 14000, slots: ['pagi', 'siang'] },
      ],
    },
    {
      id: 'r4',
      name: 'Bakso & Mie Pak Kumis',
      category: 'Bakso & Mie',
      rating: 4.6,
      reviews: 145,
      isOpen: true,
      openHours: '10:00 - 21:30',
      address: 'Jl. Dr. Soetomo No. 27, Cilacap',
      lat: -7.7224,
      lng: 109.0148,
      image: 'assets/images/bakso.jpg',
      menus: [
        { id: 'm9', name: 'Bakso Sapi Halus + Mie Kuning', price: 13000, slots: ['siang', 'malam'] },
        { id: 'm10', name: 'Bakso Urat Komplit + Tetelan', price: 17000, slots: ['siang', 'malam'] },
      ],
    },
    {
      id: 'r5',
      name: 'Nasi Goreng Jawa Mbah Joyo',
      category: 'Nasi Goreng & Bakmi',
      rating: 4.8,
      reviews: 276,
      isOpen: false,
      openHours: '17:00 - 00:30',
      address: 'Jl. Jend. Ahmad Yani No. 65, Cilacap',
      lat: -7.7248,
      lng: 109.0091,
      image: 'assets/images/nasgor.jpg',
      menus: [
        { id: 'm11', name: 'Nasi Goreng Jawa Telur Ceplok', price: 14000, slots: ['malam'] },
        { id: 'm12', name: 'Magelangan Spesial Mbah Joyo', price: 15000, slots: ['malam'] },
      ],
    },
    {
      id: 'r6',
      name: 'Mie Ayam Jamur Pangsit 99',
      category: 'Bakso & Mie',
      rating: 4.7,
      reviews: 164,
      isOpen: true,
      openHours: '09:00 - 21:00',
      address: 'Jl. Rinjani No. 11, Sidanegara, Cilacap',
      lat: -7.7128,
      lng: 109.0169,
      image: 'assets/images/mieayam.jpg',
      menus: [
        { id: 'm13', name: 'Mie Ayam Original + Pangsit Goreng', price: 10000, slots: ['pagi', 'siang', 'malam'] },
        { id: 'm14', name: 'Mie Ayam Jamur + Ceker', price: 13000, slots: ['siang', 'malam'] },
      ],
    },
    {
      id: 'r7',
      name: 'Pecel Lele & Penyetan Cak Arif',
      category: 'Penyetan & Bakar',
      rating: 4.5,
      reviews: 98,
      isOpen: true,
      openHours: '11:00 - 23:00',
      address: 'Jl. Tentara Pelajar No. 104, Cilacap Utara',
      lat: -7.7015,
      lng: 109.0268,
      image: 'assets/images/pecellele.jpg',
      menus: [
        { id: 'm15', name: 'Nasi Tahu Tempe Penyet Sambal Terasi', price: 9000, slots: ['siang', 'malam'] },
        { id: 'm16', name: 'Nasi Pecel Lele + Lalapan', price: 15000, slots: ['siang', 'malam'] },
        { id: 'm17', name: 'Nasi Ayam Bakar Madu', price: 21000, slots: ['siang', 'malam'] },
      ],
    },
    {
      id: 'r8',
      name: 'Sate & Angkringan Mas Dion',
      category: 'Sate & Angkringan',
      rating: 4.8,
      reviews: 205,
      isOpen: false,
      openHours: '16:30 - 23:30',
      address: 'Jl. Kalimantan No. 31, Gunungsimping',
      lat: -7.7152,
      lng: 109.0235,
      image: 'assets/images/sate.jpg',
      menus: [
        { id: 'm18', name: 'Paket 2 Nasi Kucing + 3 Sate-satean', price: 12000, slots: ['malam'] },
        { id: 'm19', name: 'Sate Ayam 10 Tusuk + Lontong', price: 16000, slots: ['malam'] },
      ],
    },
    {
      id: 'r9',
      name: 'Lontong Opor & Bubur Ayam Pak Mul',
      category: 'Sarapan & Masakan Rumah',
      rating: 4.8,
      reviews: 340,
      isOpen: true,
      openHours: '06:00 - 13:00',
      address: 'Jl. Jend. Ahmad Yani No. 53, Cilacap Selatan (Dekat Alun-Alun)',
      lat: -7.7279,
      lng: 109.0095,
      image: 'assets/images/soto.jpg',
      menus: [
        { id: 'm20', name: 'Lontong Opor Ayam Kampung', price: 15000, slots: ['pagi', 'siang'] },
        { id: 'm21', name: 'Bubur Ayam Kuah Opor', price: 15000, slots: ['pagi'] },
        { id: 'm22', name: 'Lontong Opor + Ati Ampela', price: 19000, slots: ['pagi', 'siang'] },
      ],
    },
    {
      id: 'r10',
      name: 'Bubur Ayam Priangan (Depan RSUD)',
      category: 'Sarapan & Bubur',
      rating: 4.7,
      reviews: 218,
      isOpen: true,
      openHours: '06:00 - 21:30',
      address: 'Jl. Gatot Subroto No. 37, Sidanegara, Cilacap Tengah',
      lat: -7.6986,
      lng: 109.0232,
      image: 'assets/images/soto.jpg',
      menus: [
        { id: 'm23', name: 'Bubur Ayam Komplit Cakwe', price: 16000, slots: ['pagi', 'malam'] },
        { id: 'm24', name: 'Lontong Opor Kuah Kental', price: 18000, slots: ['pagi', 'siang'] },
      ],
    },
    {
      id: 'r11',
      name: 'Sate Ayam Martawi',
      category: 'Sate & Kuliner Khas',
      rating: 4.4,
      reviews: 420,
      isOpen: true,
      openHours: '09:00 - 21:00',
      address: 'Jl. Brigjen Katamso No. 56, Sidanegara, Cilacap Tengah',
      lat: -7.7235,
      lng: 109.0112,
      image: 'assets/images/sate.jpg',
      menus: [
        { id: 'm25', name: 'Sop Ayam Hangat + Nasi', price: 18000, slots: ['siang', 'malam'] },
        { id: 'm26', name: 'Sate Ayam Jumbo + Lontong', price: 22000, slots: ['siang', 'malam'] },
        { id: 'm27', name: 'Sate Kulit Bumbu Kacang', price: 20000, slots: ['siang', 'malam'] },
      ],
    },
    {
      id: 'r12',
      name: 'Mie Ayam & Bakso Pak Sabar (Ojo Lali)',
      category: 'Bakso & Mie',
      rating: 4.6,
      reviews: 385,
      isOpen: true,
      openHours: '09:00 - 21:30',
      address: 'Jl. MT. Haryono No. 20, Tegalreja, Cilacap Selatan',
      lat: -7.7055,
      lng: 109.0062,
      image: 'assets/images/mieayam.jpg',
      menus: [
        { id: 'm28', name: 'Mie Ayam Original', price: 12000, slots: ['pagi', 'siang', 'malam'] },
        { id: 'm29', name: 'Mie Ayam Bakso Urat', price: 17000, slots: ['siang', 'malam'] },
        { id: 'm30', name: 'Bakso Kuah Sapi', price: 15000, slots: ['siang', 'malam'] },
      ],
    },
    {
      id: 'r13',
      name: 'Bakso & Mie Ayam Ceker Pak Sariman',
      category: 'Bakso & Mie',
      rating: 4.6,
      reviews: 245,
      isOpen: true,
      openHours: '10:00 - 21:00',
      address: 'Jl. Rinjani, Perumahan Pertamina, Sidanegara, Cilacap Tengah',
      lat: -7.7082,
      lng: 109.0172,
      image: 'assets/images/bakso.jpg',
      menus: [
        { id: 'm31', name: 'Bakso Biasa + Mie', price: 13000, slots: ['siang', 'malam'] },
        { id: 'm32', name: 'Mie Ayam Ceker', price: 14000, slots: ['siang', 'malam'] },
        { id: 'm33', name: 'Bakso Granat Pedas', price: 18000, slots: ['siang', 'malam'] },
      ],
    },
    {
      id: 'r14',
      name: 'Bakso Pak Gepeng',
      category: 'Bakso & Mie',
      rating: 4.6,
      reviews: 198,
      isOpen: true,
      openHours: '09:00 - 21:00',
      address: 'Jl. Pemintalan, Tambakreja, Cilacap Selatan',
      lat: -7.7358,
      lng: 109.0037,
      image: 'assets/images/bakso.jpg',
      menus: [
        { id: 'm34', name: 'Bakso Sapi Halus', price: 14000, slots: ['siang', 'malam'] },
        { id: 'm35', name: 'Bakso + Sate Bakso Bakar', price: 18000, slots: ['siang', 'malam'] },
      ],
    },
    {
      id: 'r15',
      name: 'Soto Sokaraja Pak Sam',
      category: 'Soto & Kuah Hangat',
      rating: 4.6,
      reviews: 210,
      isOpen: true,
      openHours: '09:00 - 21:00',
      address: 'Jl. Brigjen Katamso No. 31, Sidanegara, Cilacap Tengah',
      lat: -7.7255,
      lng: 109.0112,
      image: 'assets/images/soto.jpg',
      menus: [
        { id: 'm36', name: 'Soto Sokaraja Ayam + Ketupat', price: 15000, slots: ['pagi', 'siang', 'malam'] },
        { id: 'm37', name: 'Soto Sokaraja Daging Sapi', price: 19000, slots: ['siang', 'malam'] },
      ],
    },
    {
      id: 'r16',
      name: 'Soto Kwali Pak Edi',
      category: 'Soto & Kuah Hangat',
      rating: 4.5,
      reviews: 154,
      isOpen: true,
      openHours: '07:00 - 16:00',
      address: 'Jl. Ir. H. Juanda, Sidanegara, Cilacap Tengah',
      lat: -7.6963,
      lng: 109.0265,
      image: 'assets/images/soto.jpg',
      menus: [
        { id: 'm38', name: 'Soto Kwali Sapi + Nasi', price: 14000, slots: ['pagi', 'siang'] },
        { id: 'm39', name: 'Soto Kwali + Telur + Gorengan', price: 17000, slots: ['pagi', 'siang'] },
      ],
    },
    {
      id: 'r17',
      name: 'Ayam Geprek Napoli (Dekat PNC)',
      category: 'Ayam & Geprek',
      rating: 4.6,
      reviews: 162,
      isOpen: true,
      openHours: '09:00 - 21:30',
      address: 'Jl. Dr. Soetomo (Depan SMK Dr. Soetomo), Sidakaya, Cilacap',
      lat: -7.7176,
      lng: 109.0195,
      image: 'assets/images/geprek.jpg',
      menus: [
        { id: 'm40', name: 'Nasi Sop Tempe Tahu Hemat', price: 10000, slots: ['pagi', 'siang', 'malam'] },
        { id: 'm41', name: 'Nasi Sop Nugget', price: 13000, slots: ['pagi', 'siang', 'malam'] },
        { id: 'm42', name: 'Nasi Ayam Geprek Sambal Bawang', price: 14000, slots: ['siang', 'malam'] },
      ],
    },
    {
      id: 'r18',
      name: 'Dunia Sop Dr. Soetomo',
      category: 'Warteg & Masakan Rumah',
      rating: 4.7,
      reviews: 175,
      isOpen: true,
      openHours: '11:30 - 21:30',
      address: 'Jl. Dr. Soetomo No. 7, Sidakaya, Cilacap Selatan',
      lat: -7.7232,
      lng: 109.0171,
      image: 'assets/images/warteg.jpg',
      menus: [
        { id: 'm43', name: 'Paket Nasi Telur Katsu', price: 12000, slots: ['siang', 'malam'] },
        { id: 'm44', name: 'Sop Ayam Kampung + Nasi', price: 16000, slots: ['siang', 'malam'] },
        { id: 'm45', name: 'Sop Ikan Tuna + Nasi', price: 18000, slots: ['siang', 'malam'] },
      ],
    },
    {
      id: 'r19',
      name: 'Sambel Ndower Angkringan',
      category: 'Sate & Angkringan',
      rating: 4.6,
      reviews: 140,
      isOpen: false,
      openHours: '16:30 - 23:30',
      address: 'Jl. Dr. Soetomo, Karangcengis, Sidakaya, Cilacap',
      lat: -7.7210,
      lng: 109.0182,
      image: 'assets/images/sate.jpg',
      menus: [
        { id: 'm46', name: 'Paket 2 Nasi Kucing + 2 Sate + Es Teh', price: 11000, slots: ['malam'] },
        { id: 'm47', name: 'Nasi Sambel Ndower + Telur', price: 13000, slots: ['malam'] },
      ],
    },
    {
      id: 'r20',
      name: 'Mie & Nasi Goreng Abbasy Soetomo',
      category: 'Nasi Goreng & Bakmi',
      rating: 4.6,
      reviews: 132,
      isOpen: false,
      openHours: '16:00 - 23:00',
      address: 'Jl. Dr. Soetomo, Sidakaya, Cilacap',
      lat: -7.7195,
      lng: 109.0188,
      image: 'assets/images/nasgor.jpg',
      menus: [
        { id: 'm48', name: 'Nasi Goreng Rumahan Telur', price: 14000, slots: ['malam'] },
        { id: 'm49', name: 'Mie Goreng / Rebus Spesial', price: 14000, slots: ['malam'] },
      ],
    },
    {
      id: 'r21',
      name: 'Pecel Lele Lamongan Satu',
      category: 'Penyetan & Bakar',
      rating: 4.5,
      reviews: 168,
      isOpen: false,
      openHours: '16:00 - 23:00',
      address: 'Jl. Damar No. 137, Cilacap Utara',
      lat: -7.6885,
      lng: 109.0278,
      image: 'assets/images/pecellele.jpg',
      menus: [
        { id: 'm50', name: 'Pecel Lele + Nasi + Lalapan', price: 15000, slots: ['malam'] },
        { id: 'm51', name: 'Nasi Goreng Lamongan', price: 15000, slots: ['malam'] },
        { id: 'm52', name: 'Nasi Ayam Goreng Lamongan', price: 18000, slots: ['malam'] },
      ],
    },
    {
      id: 'r22',
      name: 'Tahu Masak Pak Tambur (Sejak 1979)',
      category: 'Kuliner Legendaris',
      rating: 4.7,
      reviews: 290,
      isOpen: true,
      openHours: '12:00 - 23:00',
      address: 'Jl. Anggrek No. 68, Sidakaya, Cilacap Selatan',
      lat: -7.7307,
      lng: 109.0124,
      image: 'assets/images/warteg.jpg',
      menus: [
        { id: 'm53', name: 'Tahu Masak Lontong Komplit', price: 12000, slots: ['siang', 'malam'] },
        { id: 'm54', name: 'Tahu Masak + Telur Rebus', price: 15000, slots: ['siang', 'malam'] },
      ],
    },
    {
      id: 'r23',
      name: 'New Aroma Resto',
      category: 'Nasi Goreng & Seafood',
      rating: 4.4,
      reviews: 1240,
      isOpen: true,
      openHours: '09:30 - 23:00',
      address: 'Jl. Letnan Jend. Suprapto No. 1, Sidanegara, Cilacap Tengah',
      lat: -7.7208,
      lng: 109.0095,
      image: 'assets/images/nasgor.jpg',
      menus: [
        { id: 'm55', name: 'Nasi Goreng Spesial Aroma', price: 22000, slots: ['siang', 'malam'] },
        { id: 'm56', name: 'Mie Goreng Seafood', price: 24000, slots: ['siang', 'malam'] },
      ],
    },
    {
      id: 'r24',
      name: 'Lesehan Ikan Bakar 70',
      category: 'Penyetan & Seafood',
      rating: 4.5,
      reviews: 310,
      isOpen: true,
      openHours: '07:00 - 22:00',
      address: 'Jl. Pasir Emas, Pandanarang, Cilacap Selatan',
      lat: -7.7378,
      lng: 109.0204,
      image: 'assets/images/pecellele.jpg',
      menus: [
        { id: 'm57', name: 'Nasi Ikan Bakar + Sambal', price: 20000, slots: ['siang', 'malam'] },
        { id: 'm58', name: 'Nasi Udang / Cumi Goreng', price: 23000, slots: ['siang', 'malam'] },
      ],
    },
    {
      id: 'r25',
      name: 'Warung Makan Mbak Lili',
      category: 'Warteg & Masakan Rumah',
      rating: 4.6,
      reviews: 185,
      isOpen: true,
      openHours: '11:00 - 20:00',
      address: 'Tanjungsari, Gunungsimping, Cilacap Tengah',
      lat: -7.7118,
      lng: 109.0222,
      image: 'assets/images/soto.jpg',
      menus: [
        { id: 'm59', name: 'Nasi Sayur & Lauk Rumahan', price: 14000, slots: ['siang', 'malam'] },
        { id: 'm60', name: 'Sop Gurame Segar + Nasi', price: 24000, slots: ['siang', 'malam'] },
      ],
    },
    {
      id: 'r26',
      name: 'RM Sate Kambing & Lesehan Sidoroso',
      category: 'Sate & Kuliner Khas',
      rating: 4.6,
      reviews: 410,
      isOpen: true,
      openHours: '09:00 - 22:00',
      address: 'Jl. Rinjani No. 47A, Sidanegara, Cilacap Tengah',
      lat: -7.7045,
      lng: 109.0191,
      image: 'assets/images/sate.jpg',
      menus: [
        { id: 'm61', name: 'Nasi Goreng Kambing', price: 22000, slots: ['siang', 'malam'] },
        { id: 'm62', name: 'Tongseng / Gulai + Nasi', price: 24000, slots: ['siang', 'malam'] },
      ],
    },
  ];

  // --------------------------------------------------------------------------
  // 2. UTILITAS TANGGAL, JARAK, HARGA & STOK
  // --------------------------------------------------------------------------
  function getTodayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate()
    ).padStart(2, '0')}`;
  }

  function addDaysISO(baseISO, days) {
    const [y, m, d] = baseISO.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    dt.setDate(dt.getDate() + days);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(
      dt.getDate()
    ).padStart(2, '0')}`;
  }

  function getDaysDiffFromToday(targetISO) {
    const [ty, tm, td] = getTodayISO().split('-').map(Number);
    const [y, m, d] = targetISO.split('-').map(Number);
    const today = new Date(ty, tm - 1, td);
    const target = new Date(y, m - 1, d);
    return Math.round((target - today) / (1000 * 60 * 60 * 24));
  }

  function formatDateID(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(dt);
  }

  function formatRupiah(num) {
    return 'Rp' + Math.round(Number(num) || 0).toLocaleString('id-ID');
  }

  function formatShortPrice(num) {
    return 'Rp' + Math.round(num / 1000) + 'rb';
  }

  function calculateDistanceMeters(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function formatDistance(meters) {
    if (meters < 1000) return `${meters} m`;
    return `${(meters / 1000).toFixed(1).replace('.', ',')} km`;
  }

  function getExpiryStatus(expiryDateISO) {
    const daysLeft = getDaysDiffFromToday(expiryDateISO);
    if (daysLeft < 0) {
      return {
        tier: 'danger',
        daysLeft,
        label: `Kedaluwarsa ${Math.abs(daysLeft)} hari lalu`,
      };
    }
    if (daysLeft === 0) {
      return { tier: 'danger', daysLeft, label: 'Kedaluwarsa Hari Ini' };
    }
    if (daysLeft < 3) {
      return {
        tier: 'danger',
        daysLeft,
        label: `Kedaluwarsa dalam ${daysLeft} hari`,
      };
    }
    if (daysLeft <= 7) {
      return {
        tier: 'warning',
        daysLeft,
        label: `Kedaluwarsa dalam ${daysLeft} hari`,
      };
    }
    return {
      tier: 'safe',
      daysLeft,
      label: `Masih aman (${daysLeft} hari lagi)`,
    };
  }

  function getCategoryIcon(cat) {
    if (cat === 'Kulkas') return '🧊';
    if (cat === 'Dapur') return '🍳';
    return '🌾';
  }

  function isRestoOpenNow(openHours, fallbackOpen) {
    if (!openHours || typeof openHours !== 'string') return Boolean(fallbackOpen);
    const match = openHours.match(/(\d{1,2})[.:](\d{2})\s*[-–]\s*(\d{1,2})[.:](\d{2})/);
    if (!match) return Boolean(fallbackOpen);
    const startMin = Number(match[1]) * 60 + Number(match[2]);
    const endMin = Number(match[3]) * 60 + Number(match[4]);
    const now = new Date();
    const curMin = now.getHours() * 60 + now.getMinutes();
    if (endMin >= startMin) {
      return curMin >= startMin && curMin <= endMin;
    }
    return curMin >= startMin || curMin <= endMin;
  }

  function createFallbackFoodSvg(title) {
    const safeTitle = String(title || 'Menu Hemat')
      .replace(/[<>&"']/g, '')
      .slice(0, 22);
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="280" viewBox="0 0 400 280">` +
      `<rect width="400" height="280" fill="#FFF7F0"/>` +
      `<text x="200" y="128" text-anchor="middle" font-size="44">🍲</text>` +
      `<text x="200" y="182" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="18" fill="#252525">${safeTitle}</text>` +
      `</svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  // --------------------------------------------------------------------------
  // 3. STATE & PENYIMPANAN LOKAL
  // --------------------------------------------------------------------------
  function createInitialPantry() {
    const today = getTodayISO();
    return [
      {
        id: 'p1',
        name: 'Susu UHT Full Cream',
        quantity: '1 liter',
        category: 'Kulkas',
        expiryDate: addDaysISO(today, 1), // < 3 hari -> Merah
        isConsumed: false,
      },
      {
        id: 'p2',
        name: 'Roti Tawar Gandum',
        quantity: '1 pak (6 lembar)',
        category: 'Dapur',
        expiryDate: addDaysISO(today, 2), // < 3 hari -> Merah
        isConsumed: false,
      },
      {
        id: 'p3',
        name: 'Telur Ayam Negeri',
        quantity: '6 butir',
        category: 'Kulkas',
        expiryDate: addDaysISO(today, 5), // 3-7 hari -> Kuning Amber
        isConsumed: false,
      },
      {
        id: 'p4',
        name: 'Beras Pulen',
        quantity: '2 kg',
        category: 'Kering',
        expiryDate: addDaysISO(today, 45), // > 7 hari -> Hijau
        isConsumed: false,
      },
    ];
  }

  const defaultState = {
    activeTab: 'search', // 'search' | 'budget' | 'pantry'
    location: PRESET_LOCATIONS[0],
    searchQuery: '',
    selectedDay: 1, // 1..N atau 'all'
    pantryFilter: 'active', // 'active' | 'consumed'
    highlightedRestoId: null,
    mobileMapOpen: false,
    filters: {
      withinBudget: true,
      openOnly: false,
      under20k: false,
      near2km: false,
    },
    budget: {
      totalBudget: 150000,
      durationDays: 3,
      mealsPerDay: 3,
    },
    pantryItems: createInitialPantry(),
    mealPlans: [],
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...defaultState,
          ...parsed,
          filters: { ...defaultState.filters, ...(parsed.filters || {}) },
          budget: { ...defaultState.budget, ...(parsed.budget || {}) },
        };
      }
    } catch {
      // ignore
    }
    return { ...defaultState };
  }

  const state = loadState();
  if (!state.mealPlans || state.mealPlans.length === 0) {
    state.mealPlans = buildMealPlans(state.budget, state.pantryItems);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }

  // --------------------------------------------------------------------------
  // 4. ALGORITMA PENYUSUN MENU HEMAT (USE-IT-FIRST + ANTI-BOSAN)
  // --------------------------------------------------------------------------
  function getAllFlatMenus() {
    const list = [];
    RESTAURANTS.forEach((r) => {
      const distanceMeters = calculateDistanceMeters(
        state.location.lat,
        state.location.lng,
        r.lat,
        r.lng
      );
      const currentlyOpen = isRestoOpenNow(r.openHours, r.isOpen);
      r.menus.forEach((m) => {
        list.push({
          menuId: m.id,
          menuName: m.name,
          price: m.price,
          slots: m.slots,
          restoId: r.id,
          restoName: r.name,
          category: r.category,
          rating: r.rating,
          isOpen: currentlyOpen,
          openHours: r.openHours,
          address: r.address,
          lat: r.lat,
          lng: r.lng,
          image: r.image,
          distanceMeters,
        });
      });
    });
    return list;
  }

  function buildMealPlans(budgetCfg, pantryItems) {
    const { totalBudget, durationDays, mealsPerDay } = budgetCfg;
    const slots = mealsPerDay === 3 ? ['Pagi', 'Siang', 'Malam'] : ['Siang', 'Malam'];
    const totalSlots = durationDays * mealsPerDay;

    // Prioritas 1: Stok Rumah (urut kedaluwarsa terdekat, maksimal 1-2 slot per hari awal)
    const activePantry = [...pantryItems]
      .filter((p) => !p.isConsumed)
      .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate));

    const pantryQueue = [...activePantry];
    const allMenus = getAllFlatMenus();

    const plans = [];
    let remainingBudget = totalBudget;
    const recentMenuIds = [];
    const recentRestoIds = [];

    // Hitung sisa slot setelah memakai stok rumah
    const pantryCoverCount = Math.min(totalSlots, pantryQueue.length);
    const warungSlotCount = Math.max(1, totalSlots - pantryCoverCount);
    const avgBudgetPerWarung = Math.floor(totalBudget / warungSlotCount);

    let slotCounter = 0;
    for (let day = 1; day <= durationDays; day++) {
      for (const slotLabel of slots) {
        slotCounter += 1;

        // Gunakan stok rumah di slot-slot awal jika masih ada
        if (pantryQueue.length > 0 && (slotLabel === 'Pagi' || day === 1)) {
          const pantryItem = pantryQueue.shift();
          plans.push({
            id: `plan-${day}-${slotLabel}`,
            day,
            slot: slotLabel,
            sourceType: 'pantry',
            pantryItemId: pantryItem.id,
            title: `Olahan ${pantryItem.name}`,
            subtitle: `Stok ${pantryItem.category} (${pantryItem.quantity}) • Habiskan sebelum ${formatDateID(pantryItem.expiryDate)}`,
            price: 0,
            isCompleted: false,
            image: 'assets/images/warteg.jpg',
          });
          continue;
        }

        const remainingWarungSlots = Math.max(1, totalSlots - slotCounter + 1);
        const dynamicMax = Math.max(
          avgBudgetPerWarung,
          Math.floor(remainingBudget / remainingWarungSlots)
        );

        const slotLower = slotLabel.toLowerCase();
        let candidates = allMenus.filter((m) => m.price <= dynamicMax);
        if (candidates.length === 0) {
          candidates = [...allMenus].sort((a, b) => a.price - b.price).slice(0, 4);
        }

        // Skor kesesuaian waktu & anti-bosan
        const scored = candidates.map((m) => {
          let score = 100;
          if (m.slots.includes(slotLower)) score += 25;
          if (m.isOpen) score += 10;
          if (recentMenuIds.includes(m.menuId)) score -= 45;
          if (recentRestoIds.slice(-2).includes(m.restoId)) score -= 25;
          score -= Math.round(m.distanceMeters / 400);
          return { m, score };
        });
        scored.sort((a, b) => b.score - a.score);

        const picked = scored[0].m;
        remainingBudget = Math.max(0, remainingBudget - picked.price);
        recentMenuIds.push(picked.menuId);
        recentRestoIds.push(picked.restoId);
        if (recentMenuIds.length > 5) recentMenuIds.shift();

        plans.push({
          id: `plan-${day}-${slotLabel}`,
          day,
          slot: slotLabel,
          sourceType: 'warung',
          menuId: picked.menuId,
          restoId: picked.restoId,
          title: picked.menuName,
          price: picked.price,
          isCompleted: false,
        });
      }
    }

    return plans;
  }

  // --------------------------------------------------------------------------
  // 5. DOM REFERENCES
  // --------------------------------------------------------------------------
  const dom = {
    logoHomeLink: document.getElementById('logoHomeLink'),
    openLocationBtn: document.getElementById('openLocationBtn'),
    currentLocationLabel: document.getElementById('currentLocationLabel'),
    navLinks: document.querySelectorAll('[data-nav-tab]'),
    widgetTabs: document.querySelectorAll('[data-widget-tab]'),
    navExpiringBadge: document.getElementById('navExpiringBadge'),
    tabExpiringBadge: document.getElementById('tabExpiringBadge'),
    panelSearch: document.getElementById('panelSearch'),
    panelBudget: document.getElementById('panelBudget'),
    panelPantry: document.getElementById('panelPantry'),
    searchMenuForm: document.getElementById('searchMenuForm'),
    searchMenuInput: document.getElementById('searchMenuInput'),
    detectGpsBtn: document.getElementById('detectGpsBtn'),
    gpsBtnLabel: document.getElementById('gpsBtnLabel'),
    budgetPlanForm: document.getElementById('budgetPlanForm'),
    budgetTotalInput: document.getElementById('budgetTotalInput'),
    budgetDaysInput: document.getElementById('budgetDaysInput'),
    budgetFreqSelect: document.getElementById('budgetFreqSelect'),
    liveBudgetHint: document.getElementById('liveBudgetHint'),
    pantryForm: document.getElementById('pantryForm'),
    pantryNameInput: document.getElementById('pantryNameInput'),
    pantryQtyInput: document.getElementById('pantryQtyInput'),
    pantryCatSelect: document.getElementById('pantryCatSelect'),
    pantryExpiryInput: document.getElementById('pantryExpiryInput'),
    modeAContainer: document.getElementById('modeAContainer'),
    modeBContainer: document.getElementById('modeBContainer'),
    budgetStatusPill: document.getElementById('budgetStatusPill'),
    dailyTargetText: document.getElementById('dailyTargetText'),
    budgetSubText: document.getElementById('budgetSubText'),
    budgetSpentText: document.getElementById('budgetSpentText'),
    budgetRemainText: document.getElementById('budgetRemainText'),
    budgetProgressBar: document.getElementById('budgetProgressBar'),
    avgSlotCostText: document.getElementById('avgSlotCostText'),
    pantrySavedSlotsText: document.getElementById('pantrySavedSlotsText'),
    smartPantryAlertCard: document.getElementById('smartPantryAlertCard'),
    smartAlertDesc: document.getElementById('smartAlertDesc'),
    smartAlertList: document.getElementById('smartAlertList'),
    goToPantryFromAlertBtn: document.getElementById('goToPantryFromAlertBtn'),
    filterWithinBudget: document.getElementById('filterWithinBudget'),
    filterBudgetLimitLabel: document.getElementById('filterBudgetLimitLabel'),
    filterOpenOnly: document.getElementById('filterOpenOnly'),
    filterUnder20k: document.getElementById('filterUnder20k'),
    filterNear2km: document.getElementById('filterNear2km'),
    dayTabsContainer: document.getElementById('dayTabsContainer'),
    centerResultCount: document.getElementById('centerResultCount'),
    menuCardsList: document.getElementById('menuCardsList'),
    modeAEmptyState: document.getElementById('modeAEmptyState'),
    resetModeAFiltersBtn: document.getElementById('resetModeAFiltersBtn'),
    mapLocationName: document.getElementById('mapLocationName'),
    mapCanvas: document.getElementById('mapCanvas'),
    recenterMapBtn: document.getElementById('recenterMapBtn'),
    mobileMapToggleWrap: document.getElementById('mobileMapToggleWrap'),
    mobileMapToggleBtn: document.getElementById('mobileMapToggleBtn'),
    mobileMapToggleText: document.getElementById('mobileMapToggleText'),
    countSafe: document.getElementById('countSafe'),
    countWarning: document.getElementById('countWarning'),
    countDanger: document.getElementById('countDanger'),
    pantryCardsList: document.getElementById('pantryCardsList'),
    pantryEmptyState: document.getElementById('pantryEmptyState'),
    pantryFilterBtns: document.querySelectorAll('[data-pantry-filter]'),
    presetLocationsList: document.getElementById('presetLocationsList'),
    customLocForm: document.getElementById('customLocForm'),
    customLocInput: document.getElementById('customLocInput'),
    detailModal: document.getElementById('detailModal'),
    detailModalBody: document.getElementById('detailModalBody'),
    toast: document.getElementById('toast'),
  };

  let leafletMap = null;
  let leafletMarkersLayer = null;
  let toastTimer = null;

  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.toast.classList.add('hidden'), 3200);
  }

  // --------------------------------------------------------------------------
  // 6. SWITCH TAB & MODE A vs MODE B
  // --------------------------------------------------------------------------
  function setActiveTab(tabName) {
    state.activeTab = tabName;

    dom.navLinks.forEach((btn) =>
      btn.classList.toggle('active', btn.getAttribute('data-nav-tab') === tabName)
    );
    dom.widgetTabs.forEach((btn) => {
      const isMatch = btn.getAttribute('data-widget-tab') === tabName;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    dom.panelSearch.classList.toggle('hidden', tabName !== 'search');
    dom.panelBudget.classList.toggle('hidden', tabName !== 'budget');
    dom.panelPantry.classList.toggle('hidden', tabName !== 'pantry');

    const isPantryMode = tabName === 'pantry';
    dom.modeAContainer.classList.toggle('hidden', isPantryMode);
    dom.modeBContainer.classList.toggle('hidden', !isPantryMode);
    dom.mobileMapToggleWrap.classList.toggle('hidden', isPantryMode);

    if (tabName === 'search' && state.searchQuery.trim()) {
      state.selectedDay = 'all';
    } else if (tabName === 'budget' && state.selectedDay === 'all') {
      state.selectedDay = 1;
    }

    saveState();
    renderAll();

    if (!isPantryMode && leafletMap) {
      setTimeout(() => leafletMap.invalidateSize(), 80);
    }
  }

  // --------------------------------------------------------------------------
  // 7. RENDER RINGKASAN ANGGARAN & SMART PANTRY ALERT (KOLOM KIRI MODE A)
  // --------------------------------------------------------------------------
  function renderExpiringBadges() {
    const activeItems = state.pantryItems.filter((p) => !p.isConsumed);
    const criticalItems = activeItems.filter(
      (p) => getExpiryStatus(p.expiryDate).tier === 'danger'
    );
    const count = criticalItems.length;

    [dom.navExpiringBadge, dom.tabExpiringBadge].forEach((badge) => {
      badge.textContent = String(count);
      badge.classList.toggle('hidden', count === 0);
    });
  }

  function renderLeftColumn() {
    const { totalBudget, durationDays, mealsPerDay } = state.budget;
    const dailyTarget = Math.round(totalBudget / Math.max(1, durationDays));
    const totalSlots = durationDays * mealsPerDay;
    const avgSlot = Math.floor(totalBudget / Math.max(1, totalSlots));

    const spent = state.mealPlans
      .filter((p) => p.isCompleted)
      .reduce((s, p) => s + Number(p.price || 0), 0);
    const remain = Math.max(0, totalBudget - spent);
    const pct = Math.min(100, Math.round((spent / Math.max(1, totalBudget)) * 100));

    const plannedCost = state.mealPlans.reduce((s, p) => s + Number(p.price || 0), 0);
    const isWithin = plannedCost <= totalBudget && spent <= totalBudget;

    const pantrySavedCount = state.mealPlans.filter((p) => p.sourceType === 'pantry').length;

    dom.dailyTargetText.textContent = `Target: ${formatRupiah(dailyTarget)}/hari`;
    dom.budgetSubText.textContent = `Total ${formatRupiah(totalBudget)} • ${durationDays} Hari • ${mealsPerDay}x makan/hari`;
    dom.budgetSpentText.textContent = formatRupiah(spent);
    dom.budgetRemainText.textContent = formatRupiah(remain);
    dom.budgetProgressBar.style.width = `${pct}%`;
    dom.avgSlotCostText.textContent = formatRupiah(avgSlot);
    dom.pantrySavedSlotsText.textContent = `${pantrySavedCount} porsi`;
    dom.filterBudgetLimitLabel.textContent = `≤ ${formatRupiah(avgSlot)}`;

    dom.budgetStatusPill.textContent = isWithin ? 'Sesuai Anggaran' : 'Perlu Penyesuaian';
    dom.budgetStatusPill.className = `status-pill ${
      isWithin ? 'status-pill-green' : 'status-pill-amber'
    }`;

    // Peringatan Pintar Stok Rumah
    const urgentItems = state.pantryItems
      .filter((item) => !item.isConsumed)
      .map((item) => ({ item, status: getExpiryStatus(item.expiryDate) }))
      .filter((x) => x.status.tier === 'danger' || x.status.tier === 'warning')
      .sort((a, b) => a.status.daysLeft - b.status.daysLeft);

    if (urgentItems.length === 0) {
      dom.smartPantryAlertCard.classList.add('hidden');
    } else {
      dom.smartPantryAlertCard.classList.remove('hidden');
      const criticalCount = urgentItems.filter((x) => x.status.tier === 'danger').length;
      const highlightCount = criticalCount > 0 ? criticalCount : urgentItems.length;
      dom.smartAlertDesc.textContent = `Gunakan dulu ${highlightCount} bahan di rumah sebelum beli makan di luar.`;

      dom.smartAlertList.innerHTML = urgentItems
        .slice(0, 3)
        .map(
          ({ item, status }) => `
            <li>
              <span>${getCategoryIcon(item.category)} <strong>${item.name}</strong></span>
              <span class="${status.tier === 'danger' ? 'text-red' : 'text-amber'}" style="font-weight:700;">
                ${status.daysLeft <= 0 ? 'Hari Ini' : `${status.daysLeft} hr lagi`}
              </span>
            </li>
          `
        )
        .join('');
    }
  }

  // --------------------------------------------------------------------------
  // 8. RENDER KOLOM TENGAH (TAB HARIAN & KARTU MENU HORISONTAL ALA AGODA)
  // --------------------------------------------------------------------------
  function renderDayTabs() {
    const days = state.budget.durationDays;
    let tabsHtml = '';
    for (let d = 1; d <= days; d++) {
      tabsHtml += `
        <button
          type="button"
          class="day-tab ${state.selectedDay === d ? 'active' : ''}"
          data-day-tab="${d}"
        >
          Hari ${d}
        </button>
      `;
    }
    tabsHtml += `
      <button
        type="button"
        class="day-tab ${state.selectedDay === 'all' ? 'active' : ''}"
        data-day-tab="all"
      >
        Semua Menu Terdekat
      </button>
    `;

    dom.dayTabsContainer.innerHTML = tabsHtml;
    dom.dayTabsContainer.querySelectorAll('[data-day-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-day-tab');
        state.selectedDay = val === 'all' ? 'all' : Number(val);
        saveState();
        renderDayTabs();
        renderModeACenterAndMap();
      });
    });
  }

  function renderModeACenterAndMap() {
    const avgSlotBudget = Math.floor(
      state.budget.totalBudget /
        Math.max(1, state.budget.durationDays * state.budget.mealsPerDay)
    );
    const q = state.searchQuery.trim().toLowerCase();
    const allMenus = getAllFlatMenus();
    const menuLookup = new Map(allMenus.map((m) => [m.menuId, m]));

    // Jika sedang mode pencarian text atau tab "Semua Menu Terdekat"
    const isBrowseAll = state.selectedDay === 'all' || (state.activeTab === 'search' && q.length > 0);

    let cardsData = [];

    if (isBrowseAll) {
      cardsData = allMenus
        .filter((m) => {
          if (q) {
            const matchText =
              m.menuName.toLowerCase().includes(q) ||
              m.restoName.toLowerCase().includes(q) ||
              m.category.toLowerCase().includes(q);
            if (!matchText) return false;
          }
          if (state.filters.withinBudget && m.price > avgSlotBudget) return false;
          if (state.filters.openOnly && !m.isOpen) return false;
          if (state.filters.under20k && m.price >= 20000) return false;
          if (state.filters.near2km && m.distanceMeters > 2000) return false;
          return true;
        })
        .sort((a, b) => a.price - b.price || a.distanceMeters - b.distanceMeters)
        .map((m) => ({
          id: m.menuId,
          sourceType: 'warung',
          slotLabel: m.category,
          title: m.menuName,
          restoId: m.restoId,
          restoName: m.restoName,
          distanceMeters: m.distanceMeters,
          rating: m.rating,
          isOpen: m.isOpen,
          lat: m.lat,
          lng: m.lng,
          price: m.price,
          image: m.image,
          isCompleted: false,
          canMarkDone: false,
        }));
    } else {
      const dayPlans = state.mealPlans.filter((p) => p.day === state.selectedDay);
      cardsData = dayPlans
        .map((plan) => {
          if (plan.sourceType === 'pantry') {
            return {
              id: plan.id,
              sourceType: 'pantry',
              slotLabel: `Makan ${plan.slot}`,
              title: plan.title,
              restoId: null,
              restoName: plan.subtitle,
              distanceMeters: 0,
              rating: null,
              isOpen: true,
              lat: null,
              lng: null,
              price: 0,
              image: plan.image,
              isCompleted: plan.isCompleted,
              canMarkDone: true,
            };
          }
          const m = menuLookup.get(plan.menuId);
          if (!m) return null;
          return {
            id: plan.id,
            menuId: m.menuId,
            sourceType: 'warung',
            slotLabel: `Makan ${plan.slot}`,
            title: m.menuName,
            restoId: m.restoId,
            restoName: m.restoName,
            distanceMeters: m.distanceMeters,
            rating: m.rating,
            isOpen: m.isOpen,
            lat: m.lat,
            lng: m.lng,
            price: m.price,
            image: m.image,
            isCompleted: plan.isCompleted,
            canMarkDone: true,
          };
        })
        .filter(Boolean)
        .filter((c) => {
          if (c.sourceType === 'pantry') return true;
          if (state.filters.withinBudget && c.price > avgSlotBudget) return false;
          if (state.filters.openOnly && !c.isOpen) return false;
          if (state.filters.under20k && c.price >= 20000) return false;
          if (state.filters.near2km && c.distanceMeters > 2000) return false;
          return true;
        });
    }

    dom.centerResultCount.textContent = isBrowseAll
      ? `${cardsData.length} menu hemat ditemukan`
      : `Hari ${state.selectedDay} • ${cardsData.length} jadwal makan`;

    if (cardsData.length === 0) {
      dom.menuCardsList.innerHTML = '';
      dom.modeAEmptyState.classList.remove('hidden');
    } else {
      dom.modeAEmptyState.classList.add('hidden');
      dom.menuCardsList.innerHTML = cardsData
        .map((card) => {
          const isPantry = card.sourceType === 'pantry';
          const isWithin = card.price <= avgSlotBudget;
          const fallbackImg = createFallbackFoodSvg(card.title);
          const gmapsUrl =
            card.lat && card.lng
              ? `https://www.google.com/maps/dir/?api=1&destination=${card.lat},${card.lng}&travelmode=walking`
              : null;

          return `
            <article
              class="agoda-card ${card.isCompleted ? 'is-completed' : ''} ${
                state.highlightedRestoId && state.highlightedRestoId === card.restoId
                  ? 'is-highlighted'
                  : ''
              }"
              data-card-resto="${card.restoId || ''}"
              data-card-id="${card.id}"
            >
              <div class="agoda-card-media">
                <img
                  src="${card.image}"
                  alt="${card.title}"
                  loading="lazy"
                  onerror="this.onerror=null;this.src='${fallbackImg}';"
                />
                <span class="media-tag ${isPantry ? 'media-tag-pantry' : ''}">
                  ${isPantry ? 'Pakai Stok Rumah' : isWithin ? 'Sesuai Anggaran' : 'Pilihan Hemat'}
                </span>
              </div>

              <div class="agoda-card-mid">
                <div>
                  <div class="slot-badge-row">
                    <span class="slot-chip">${card.slotLabel}</span>
                    ${
                      isPantry
                        ? '<span class="open-chip">Hemat Maksimal</span>'
                        : card.isOpen
                          ? '<span class="open-chip">● Buka</span>'
                          : '<span class="closed-chip">● Tutup</span>'
                    }
                  </div>
                  <h3 class="agoda-menu-title">${card.title}</h3>
                </div>

                <p class="agoda-resto-meta">
                  <span class="agoda-resto-name">${card.restoName}</span>
                  ${
                    !isPantry
                      ? `
                        <span>• ★ ${card.rating.toFixed(1)}</span>
                        <span class="agoda-dist-badge">📍 ${formatDistance(card.distanceMeters)}</span>
                      `
                      : ''
                  }
                </p>
              </div>

              <div class="agoda-card-price-col">
                <span class="price-tag-note ${!isWithin && !isPantry ? 'over-budget' : ''}">
                  ${isPantry ? 'Gratis (Stok)' : isWithin ? 'Sesuai Target' : 'Sedikit Di Atas Rata2'}
                </span>

                <div class="price-big ${!isWithin && !isPantry ? 'is-orange' : ''}">
                  ${isPantry ? 'Rp0' : formatRupiah(card.price)}
                </div>

                <div class="card-cta-stack">
                  ${
                    card.canMarkDone
                      ? `<button type="button" class="btn-card-done ${
                          card.isCompleted ? 'done-label' : ''
                        }" data-complete-plan="${card.id}" ${card.isCompleted ? 'disabled' : ''}>
                          ${card.isCompleted ? '✓ Sudah Makan' : 'Tandai Makan'}
                        </button>`
                      : ''
                  }
                  ${
                    gmapsUrl
                      ? `<a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-route" onclick="event.stopPropagation();">
                          Rute ↗
                        </a>`
                      : ''
                  }
                </div>
              </div>
            </article>
          `;
        })
        .join('');

      // Interaksi hover -> sorot pin di peta, klik tombol "Tandai Makan", klik kartu -> modal detail
      dom.menuCardsList.querySelectorAll('.agoda-card').forEach((cardEl) => {
        const restoId = cardEl.getAttribute('data-card-resto');
        if (restoId) {
          cardEl.addEventListener('mouseenter', () => highlightPin(restoId));
          cardEl.addEventListener('mouseleave', () => highlightPin(null));
          cardEl.addEventListener('click', (e) => {
            if (e.target.closest('[data-complete-plan]') || e.target.closest('a')) return;
            openRestoModal(restoId);
          });
        }
      });

      dom.menuCardsList.querySelectorAll('[data-complete-plan]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const planId = btn.getAttribute('data-complete-plan');
          markPlanCompleted(planId);
        });
      });
    }

    renderMap(cardsData);
  }

  function markPlanCompleted(planId) {
    const target = state.mealPlans.find((p) => p.id === planId);
    if (!target || target.isCompleted) return;
    target.isCompleted = true;

    // Jika berasal dari pantry, tandai item pantry terkait habis jika tidak dipakai di hari lain
    if (target.sourceType === 'pantry' && target.pantryItemId) {
      const otherPending = state.mealPlans.some(
        (p) => p.pantryItemId === target.pantryItemId && !p.isCompleted
      );
      if (!otherPending) {
        const pItem = state.pantryItems.find((i) => i.id === target.pantryItemId);
        if (pItem) pItem.isConsumed = true;
      }
    }

    saveState();
    renderAll();
    showToast(`Tercatat! ${target.title} ditandai selesai.`);
  }

  // --------------------------------------------------------------------------
  // 9. RENDER PETA INTERAKTIF (KOLOM KANAN MODE A)
  // --------------------------------------------------------------------------
  function renderMap(cardsData) {
    dom.mapLocationName.textContent = state.location.shortName;

    // Kumpulkan restoran unik yang relevan dengan tampilan + seluruh resto terdekat
    const restoMapData = RESTAURANTS.map((r) => {
      const distanceMeters = calculateDistanceMeters(
        state.location.lat,
        state.location.lng,
        r.lat,
        r.lng
      );
      const minPrice = Math.min(...r.menus.map((m) => m.price));
      return { ...r, distanceMeters, minPrice };
    });

    if (typeof window.L !== 'undefined') {
      if (!leafletMap) {
        leafletMap = window.L.map(dom.mapCanvas, {
          center: [state.location.lat, state.location.lng],
          zoom: 14,
          zoomControl: true,
        });
        window.L.tileLayer(
          'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
          {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 19,
          }
        ).addTo(leafletMap);
        leafletMarkersLayer = window.L.layerGroup().addTo(leafletMap);
      }

      leafletMarkersLayer.clearLayers();

      // Pin User
      const userIcon = window.L.divIcon({
        className: 'bm-pin-wrap',
        html: '<div class="bm-user-pin"></div>',
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      });
      window.L.marker([state.location.lat, state.location.lng], { icon: userIcon })
        .bindTooltip(state.location.label)
        .addTo(leafletMarkersLayer);

      // Pin Harga Langsung (Oranye #FF6B00)
      const activeRestoIds = new Set(cardsData.map((c) => c.restoId).filter(Boolean));
      restoMapData.forEach((r) => {
        const isHighlighted = state.highlightedRestoId === r.id || activeRestoIds.has(r.id);
        const pinIcon = window.L.divIcon({
          className: 'bm-pin-wrap',
          html: `<div class="bm-price-pin ${
            state.highlightedRestoId === r.id ? 'active' : ''
          }" data-pin-resto="${r.id}" style="opacity:${isHighlighted ? '1' : '0.78'}">${formatShortPrice(
            r.minPrice
          )}</div>`,
          iconSize: [64, 28],
          iconAnchor: [32, 14],
        });

        const marker = window.L.marker([r.lat, r.lng], { icon: pinIcon }).addTo(
          leafletMarkersLayer
        );
        marker.bindTooltip(`${r.name} (${r.openHours}) • Mulai ${formatRupiah(r.minPrice)}`);
        marker.on('mouseover', () => highlightPin(r.id));
        marker.on('mouseout', () => highlightPin(null));
        marker.on('click', () => openRestoModal(r.id));
      });

      leafletMap.setView([state.location.lat, state.location.lng], 14, { animate: true });
    } else {
      // Fallback Offline SVG Map
      const lats = [state.location.lat, ...restoMapData.map((r) => r.lat)];
      const lngs = [state.location.lng, ...restoMapData.map((r) => r.lng)];
      const minLat = Math.min(...lats) - 0.004;
      const maxLat = Math.max(...lats) + 0.004;
      const minLng = Math.min(...lngs) - 0.004;
      const maxLng = Math.max(...lngs) + 0.004;

      const toPct = (lat, lng) => ({
        x: ((lng - minLng) / Math.max(0.0001, maxLng - minLng)) * 82 + 9,
        y: (1 - (lat - minLat) / Math.max(0.0001, maxLat - minLat)) * 78 + 11,
      });

      const uPos = toPct(state.location.lat, state.location.lng);
      const pinsHtml = restoMapData
        .map((r) => {
          const p = toPct(r.lat, r.lng);
          return `
            <button type="button" data-pin-resto="${r.id}" onclick="" style="position:absolute;left:${p.x}%;top:${p.y}%;transform:translate(-50%,-50%);background:none;border:none;padding:0;">
              <span class="bm-price-pin ${state.highlightedRestoId === r.id ? 'active' : ''}">${formatShortPrice(r.minPrice)}</span>
            </button>
          `;
        })
        .join('');

      dom.mapCanvas.innerHTML = `
        <div class="svg-map-box">
          <div class="svg-map-grid"></div>
          <div class="bm-user-pin" style="position:absolute;left:${uPos.x}%;top:${uPos.y}%;transform:translate(-50%,-50%);"></div>
          ${pinsHtml}
        </div>
      `;

      dom.mapCanvas.querySelectorAll('[data-pin-resto]').forEach((btn) => {
        const id = btn.getAttribute('data-pin-resto');
        btn.addEventListener('mouseenter', () => highlightPin(id));
        btn.addEventListener('mouseleave', () => highlightPin(null));
        btn.addEventListener('click', () => openRestoModal(id));
      });
    }
  }

  function highlightPin(restoId) {
    state.highlightedRestoId = restoId;
    document.querySelectorAll('.agoda-card').forEach((card) => {
      card.classList.toggle('is-highlighted', card.getAttribute('data-card-resto') === restoId);
    });
    document.querySelectorAll('.bm-price-pin').forEach((pin) => {
      pin.classList.toggle('active', pin.getAttribute('data-pin-resto') === restoId);
    });
  }

  // --------------------------------------------------------------------------
  // 10. RENDER MODE B: MANAJEMEN STOK & KEDALUWARSA
  // --------------------------------------------------------------------------
  function renderModeB() {
    const activeItems = state.pantryItems.filter((p) => !p.isConsumed);
    let safeCount = 0;
    let warnCount = 0;
    let dangerCount = 0;

    activeItems.forEach((item) => {
      const st = getExpiryStatus(item.expiryDate);
      if (st.tier === 'safe') safeCount += 1;
      else if (st.tier === 'warning') warnCount += 1;
      else dangerCount += 1;
    });

    dom.countSafe.textContent = String(safeCount);
    dom.countWarning.textContent = String(warnCount);
    dom.countDanger.textContent = String(dangerCount);

    const listToShow = state.pantryItems
      .filter((item) =>
        state.pantryFilter === 'active' ? !item.isConsumed : item.isConsumed
      )
      .map((item) => ({ item, status: getExpiryStatus(item.expiryDate) }))
      .sort((a, b) => a.item.expiryDate.localeCompare(b.item.expiryDate));

    if (listToShow.length === 0) {
      dom.pantryCardsList.innerHTML = '';
      dom.pantryEmptyState.classList.remove('hidden');
      return;
    }

    dom.pantryEmptyState.classList.add('hidden');
    dom.pantryCardsList.innerHTML = listToShow
      .map(({ item, status }) => {
        const badgeClass =
          status.tier === 'danger'
            ? 'countdown-red'
            : status.tier === 'warning'
              ? 'countdown-amber'
              : 'countdown-green';

        return `
          <article class="pantry-row-card">
            <div class="pantry-row-left">
              <div class="pantry-cat-icon">${getCategoryIcon(item.category)}</div>
              <div>
                <h3 class="pantry-item-title">${item.name} <span style="font-weight:500;color:#64748B;">• ${item.quantity}</span></h3>
                <p class="pantry-item-sub">
                  Kategori: <strong>${item.category}</strong> • Tanggal kedaluwarsa: <strong>${formatDateID(item.expiryDate)}</strong>
                </p>
              </div>
            </div>

            <div class="pantry-row-right">
              ${
                item.isConsumed
                  ? '<span class="countdown-badge" style="background:#F1F5F9;color:#64748B;">Sudah Habis</span>'
                  : `<span class="countdown-badge ${badgeClass}">${status.label}</span>`
              }

              <div class="pantry-actions">
                <button type="button" class="btn-pantry-done" data-pantry-toggle="${item.id}">
                  ${item.isConsumed ? 'Kembalikan' : 'Tandai Habis'}
                </button>
                <button type="button" class="btn-pantry-delete" data-pantry-del="${item.id}">
                  Hapus
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    dom.pantryCardsList.querySelectorAll('[data-pantry-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-pantry-toggle');
        const found = state.pantryItems.find((i) => i.id === id);
        if (!found) return;
        found.isConsumed = !found.isConsumed;
        state.mealPlans = buildMealPlans(state.budget, state.pantryItems);
        saveState();
        renderAll();
        showToast(
          found.isConsumed
            ? `${found.name} ditandai habis & jadwal makan diperbarui.`
            : `${found.name} dikembalikan ke stok aktif.`
        );
      });
    });

    dom.pantryCardsList.querySelectorAll('[data-pantry-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-pantry-del');
        state.pantryItems = state.pantryItems.filter((i) => i.id !== id);
        state.mealPlans = buildMealPlans(state.budget, state.pantryItems);
        saveState();
        renderAll();
        showToast('Item stok dihapus.');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 11. MODALS (DETAIL RESTO & UBAH LOKASI)
  // --------------------------------------------------------------------------
  function openRestoModal(restoId) {
    const r = RESTAURANTS.find((item) => item.id === restoId);
    if (!r) return;
    const dist = calculateDistanceMeters(state.location.lat, state.location.lng, r.lat, r.lng);
    const currentlyOpen = isRestoOpenNow(r.openHours, r.isOpen);
    const gmapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}&travelmode=walking`;
    const gmapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${r.name}, ${r.address}`
    )}`;
    const fallbackImg = createFallbackFoodSvg(r.name);

    dom.detailModalBody.innerHTML = `
      <img src="${r.image}" alt="${r.name}" style="width:100%;height:220px;object-fit:cover;display:block;" onerror="this.onerror=null;this.src='${fallbackImg}';" />
      <div style="padding:18px 20px 22px;display:flex;flex-direction:column;gap:12px;">
        <div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <span class="status-pill ${currentlyOpen ? 'status-pill-green' : 'status-pill-red'}">${
              currentlyOpen ? 'Buka Sekarang' : 'Tutup'
            } (${r.openHours})</span>
            <span class="status-pill" style="background:#FFF4EC;color:#FF6B00;">📍 ${formatDistance(dist)} dari Anda</span>
          </div>
          <h2 id="detailModalTitle" style="margin:0;font-size:1.22rem;font-weight:800;">${r.name}</h2>
          <p style="margin:3px 0 0;font-size:0.84rem;color:#64748B;">${r.category} • ★ ${r.rating.toFixed(1)} (${r.reviews} ulasan)</p>
          <p style="margin:4px 0 0;font-size:0.84rem;">${r.address}</p>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;">
          <h4 style="margin:0;font-size:0.9rem;">Daftar Menu Hemat</h4>
          ${r.menus
            .map(
              (m) => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:10px;background:#F4F6F9;border:1px solid #E2E8F0;font-size:0.86rem;">
              <span>${m.name}</span>
              <strong style="color:#16A34A;">${formatRupiah(m.price)}</strong>
            </div>
          `
            )
            .join('')}
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
          <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary-orange" style="flex:1;min-width:190px;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;">
            Rute Jalan Kaki (Google Maps) ↗
          </a>
          <a href="${gmapsSearchUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-route" style="flex:1;min-width:160px;height:46px;font-size:0.86rem;border-radius:12px;">
            Lihat Info di Google Maps ↗
          </a>
        </div>
      </div>
    `;

    dom.detailModal.classList.remove('hidden');
  }

  function renderPresetLocationsModal() {
    dom.presetLocationsList.innerHTML = PRESET_LOCATIONS.map(
      (loc) => `
      <button type="button" class="preset-loc-btn ${state.location.id === loc.id ? 'active' : ''}" data-loc-pick="${loc.id}">
        <span>📍 ${loc.label}</span>
        <span style="color:#FF6B00;font-size:0.78rem;">Pilih</span>
      </button>
    `
    ).join('');

    dom.presetLocationsList.querySelectorAll('[data-loc-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = PRESET_LOCATIONS.find((l) => l.id === btn.getAttribute('data-loc-pick'));
        if (!picked) return;
        state.location = picked;
        document.getElementById('locationModal').classList.add('hidden');
        saveState();
        renderAll();
        showToast(`Lokasi diubah ke ${picked.label}`);
      });
    });
  }

  // --------------------------------------------------------------------------
  // 12. LIVE HINT & RENDER KESELURUHAN
  // --------------------------------------------------------------------------
  function updateLiveBudgetHint() {
    const total = Math.max(0, Number(dom.budgetTotalInput.value) || 0);
    const days = Math.max(1, Number(dom.budgetDaysInput.value) || 1);
    const freq = Number(dom.budgetFreqSelect.value) || 3;
    const perDay = Math.round(total / days);
    const perMeal = Math.round(total / (days * freq));
    dom.liveBudgetHint.textContent = `Estimasi: ${formatRupiah(perDay)}/hari • ${formatRupiah(
      perMeal
    )}/makan`;
  }

  function renderAll() {
    dom.currentLocationLabel.textContent = state.location.label;
    renderExpiringBadges();
    renderLeftColumn();
    renderDayTabs();
    renderModeACenterAndMap();
    renderModeB();
  }

  // --------------------------------------------------------------------------
  // 13. EVENT BINDINGS
  // --------------------------------------------------------------------------
  function bindEvents() {
    dom.logoHomeLink.addEventListener('click', (e) => {
      e.preventDefault();
      setActiveTab('search');
    });

    dom.navLinks.forEach((btn) =>
      btn.addEventListener('click', () => setActiveTab(btn.getAttribute('data-nav-tab')))
    );
    dom.widgetTabs.forEach((btn) =>
      btn.addEventListener('click', () => setActiveTab(btn.getAttribute('data-widget-tab')))
    );

    dom.goToPantryFromAlertBtn.addEventListener('click', () => setActiveTab('pantry'));

    // Tab 1: Cari Menu Termurah
    dom.searchMenuInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      state.selectedDay = state.searchQuery.trim() ? 'all' : 1;
      renderModeACenterAndMap();
    });

    dom.searchMenuForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.searchQuery = dom.searchMenuInput.value;
      state.selectedDay = 'all';
      renderDayTabs();
      renderModeACenterAndMap();
    });

    dom.detectGpsBtn.addEventListener('click', () => {
      if (!navigator.geolocation) {
        showToast('Browser tidak mendukung GPS; memakai lokasi Cilacap.');
        return;
      }
      dom.gpsBtnLabel.textContent = 'Mendeteksi...';
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          dom.gpsBtnLabel.textContent = 'Di Sekitar Saya';
          state.location = {
            id: 'gps',
            label: 'Lokasi Saya Sekarang',
            shortName: 'Lokasi Saya',
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          };
          saveState();
          renderAll();
          showToast('Lokasi GPS berhasil diperbarui!');
        },
        () => {
          dom.gpsBtnLabel.textContent = 'Di Sekitar Saya';
          state.location = PRESET_LOCATIONS[0];
          saveState();
          renderAll();
          showToast('Menggunakan area default Sekitar Cilacap.');
        },
        { timeout: 6000 }
      );
    });

    // Tab 2: Atur Anggaran Makan
    [dom.budgetTotalInput, dom.budgetDaysInput, dom.budgetFreqSelect].forEach((el) =>
      el.addEventListener('input', updateLiveBudgetHint)
    );

    document.querySelectorAll('[data-preset-days]').forEach((btn) => {
      btn.addEventListener('click', () => {
        dom.budgetDaysInput.value = btn.getAttribute('data-preset-days');
        updateLiveBudgetHint();
      });
    });

    dom.budgetPlanForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.budget = {
        totalBudget: Math.max(15000, Number(dom.budgetTotalInput.value) || 150000),
        durationDays: Math.max(1, Math.min(30, Number(dom.budgetDaysInput.value) || 3)),
        mealsPerDay: Number(dom.budgetFreqSelect.value) === 2 ? 2 : 3,
      };
      state.mealPlans = buildMealPlans(state.budget, state.pantryItems);
      state.selectedDay = 1;
      saveState();
      renderAll();
      showToast(
        `Rekomendasi menu ${state.budget.durationDays} hari disusun! Stok kulkas diprioritaskan lebih dulu.`
      );
    });

    // Tab 3: Catat Stok & Kedaluwarsa
    dom.pantryExpiryInput.value = addDaysISO(getTodayISO(), 3);

    document.querySelectorAll('[data-quick-pantry]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [name, qty, cat, days] = btn.getAttribute('data-quick-pantry').split('|');
        dom.pantryNameInput.value = name;
        dom.pantryQtyInput.value = qty;
        dom.pantryCatSelect.value = cat;
        dom.pantryExpiryInput.value = addDaysISO(getTodayISO(), Number(days));
        dom.pantryNameInput.focus();
      });
    });

    dom.pantryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = dom.pantryNameInput.value.trim();
      const quantity = dom.pantryQtyInput.value.trim() || '1 unit';
      const category = dom.pantryCatSelect.value;
      const expiryDate = dom.pantryExpiryInput.value;
      if (!name || !expiryDate) return;

      state.pantryItems.push({
        id: 'p-' + Date.now(),
        name,
        quantity,
        category,
        expiryDate,
        isConsumed: false,
      });

      state.mealPlans = buildMealPlans(state.budget, state.pantryItems);
      state.pantryFilter = 'active';
      saveState();
      dom.pantryNameInput.value = '';
      renderAll();
      showToast(`${name} disimpan ke stok & diprioritaskan di jadwal makan!`);
    });

    dom.pantryFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.pantryFilter = btn.getAttribute('data-pantry-filter');
        dom.pantryFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderModeB();
      });
    });

    // Sidebar Filters Mode A
    [
      [dom.filterWithinBudget, 'withinBudget'],
      [dom.filterOpenOnly, 'openOnly'],
      [dom.filterUnder20k, 'under20k'],
      [dom.filterNear2km, 'near2km'],
    ].forEach(([el, key]) => {
      el.checked = state.filters[key];
      el.addEventListener('change', () => {
        state.filters[key] = el.checked;
        saveState();
        renderModeACenterAndMap();
      });
    });

    dom.resetModeAFiltersBtn.addEventListener('click', () => {
      state.searchQuery = '';
      dom.searchMenuInput.value = '';
      state.filters = { withinBudget: false, openOnly: false, under20k: false, near2km: false };
      dom.filterWithinBudget.checked = false;
      dom.filterOpenOnly.checked = false;
      dom.filterUnder20k.checked = false;
      dom.filterNear2km.checked = false;
      saveState();
      renderModeACenterAndMap();
    });

    // Map Controls
    dom.recenterMapBtn.addEventListener('click', () => {
      if (leafletMap) {
        leafletMap.setView([state.location.lat, state.location.lng], 14, { animate: true });
      }
      showToast(`Peta dipusatkan ke ${state.location.shortName}`);
    });

    dom.mobileMapToggleBtn.addEventListener('click', () => {
      state.mobileMapOpen = !state.mobileMapOpen;
      dom.modeAContainer.classList.toggle('mobile-show-map', state.mobileMapOpen);
      dom.mobileMapToggleText.textContent = state.mobileMapOpen ? 'Lihat Daftar' : 'Lihat Peta';
      if (state.mobileMapOpen && leafletMap) {
        setTimeout(() => leafletMap.invalidateSize(), 120);
      }
    });

    // Modal Lokasi & Detail
    dom.openLocationBtn.addEventListener('click', () => {
      renderPresetLocationsModal();
      document.getElementById('locationModal').classList.remove('hidden');
    });

    dom.customLocForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const txt = dom.customLocInput.value.trim();
      if (!txt) return;
      state.location = {
        ...PRESET_LOCATIONS[0],
        id: 'custom',
        label: `Sekitar ${txt}`,
        shortName: txt,
      };
      dom.customLocInput.value = '';
      document.getElementById('locationModal').classList.add('hidden');
      saveState();
      renderAll();
      showToast(`Lokasi diubah ke Sekitar ${txt}`);
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById(btn.getAttribute('data-close-modal')).classList.add('hidden');
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.add('hidden');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 14. INIT
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    dom.budgetTotalInput.value = state.budget.totalBudget;
    dom.budgetDaysInput.value = state.budget.durationDays;
    dom.budgetFreqSelect.value = String(state.budget.mealsPerDay);
    updateLiveBudgetHint();
    bindEvents();
    setActiveTab(state.activeTab);
  });
})();
