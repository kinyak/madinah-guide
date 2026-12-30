import type { Category, Site, SiteMeta, Zone, ZoneId } from '../types';

export const SITE_META: SiteMeta = {
  "title": "Jejak Sejarah Madinah",
  "arabicTitle": "المدينة المنورة — دليل السيرة والتاريخ",
  "subtitle": "Panduan Umrah Mandiri: Situs Sirah, Sahabat & Utsmaniyah yang Tenang dan Hemat",
  "lastVerified": "Desember 2026",
  "currency": "SAR",
  "referencePoint": {
    "name": "Masjid Nabawi",
    "arabic": "المسجد النبوي",
    "lat": 24.4672,
    "lng": 39.6111
  }
};

export const ZONES: Zone[] = [
  {
    "id": "zone-1",
    "code": "Z-01",
    "color": "#1C5C47",
    "name": "Sekitar Masjid Nabawi & Jejak Utsmaniyah",
    "arabic": "المنطقة المركزية والعنبرية",
    "transportSummary": "Jalan kaki dari Masjid Nabawi",
    "costBadge": "Gratis"
  },
  {
    "id": "zone-2",
    "code": "Z-02",
    "color": "#236B6E",
    "name": "Koridor Selatan & Oase Quba",
    "arabic": "قباء والعوالي",
    "transportSummary": "Jalan kaki via Jaddat Quba / Golf Cart ~10–12 SAR",
    "costBadge": "Gratis – 19 SAR"
  },
  {
    "id": "zone-3",
    "code": "Z-03",
    "color": "#A85432",
    "name": "Utara & Jalur Kronologis Uhud",
    "arabic": "طريق سيد الشهداء وأحد",
    "transportSummary": "Uber/Careem 25–40 SAR + jalan kaki",
    "costBadge": "Gratis"
  },
  {
    "id": "zone-4",
    "code": "Z-04",
    "color": "#2E4A73",
    "name": "Lingkar Barat & Barat Laut",
    "arabic": "القبلتين والعقيق",
    "transportSummary": "Uber/Careem 20–55 SAR / Bus 404",
    "costBadge": "Gratis"
  },
  {
    "id": "zone-5",
    "code": "Z-05",
    "color": "#9A6B22",
    "name": "Museum Sejarah Madinah",
    "arabic": "متاحف المدينة",
    "transportSummary": "Jalan kaki (As-Safiyyah) / Uber (Dar Al-Madinah)",
    "costBadge": "25–30 SAR"
  }
];

export const CATEGORIES: Category[] = [
  {
    "id": "mosque",
    "label": "Masjid Bersejarah"
  },
  {
    "id": "well_oasis",
    "label": "Sumur & Oase"
  },
  {
    "id": "sirah_battle",
    "label": "Sirah & Medan Sejarah"
  },
  {
    "id": "ottoman_museum",
    "label": "Utsmaniyah & Museum"
  },
  {
    "id": "cafe_culinary",
    "label": "Kafe & Kuliner"
  },
  {
    "id": "shopping_souvenir",
    "label": "Belanja & Oleh-Oleh"
  }
];

export const SITES: Site[] = [
  {
    "id": "saqifah-bani-saidah",
    "index": "01",
    "zoneId": "zone-1",
    "category": "sirah_battle",
    "nameId": "Saqifah Bani Sa'idah",
    "arabic": "سقيفة بني ساعدة",
    "transliteration": "Saqīfah Banī Sā'idah",
    "era": "Masa Kenabian & Khulafaur Rasyidin (11 H / 632 M)",
    "lat": 24.4703,
    "lng": 39.60677,
    "distanceFromHaram": "~570 m barat laut Nabawi",
    "walkingFromHaram": true,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "restricted_exterior",
    "accessBadge": "Taman / Cek Gerbang",
    "hours": "Taman berpagar; gerbang bagian dalam kerap ditutup dan jam bukanya mengikuti penataan kawasan pusat kota.",
    "bestTime": "Pagi setelah Subuh atau menjelang Ashar, saat taman sejuk dan belum ramai.",
    "summary": "Balai kabilah Banu Sa'idah tempat kaum Anshar dan Muhajirin bermusyawarah lalu membaiat Abu Bakr al-Siddiq RA sebagai khalifah pertama.",
    "history": "Saqifah Bani Sa'idah adalah balai beratap milik kabilah Banu Sa'idah di sisi barat laut Masjid Nabawi, sekitar 570 meter dari batas masjid. Tempat ini beratap dan teduh, karena itu dipakai sebagai ruang musyawarah kabilah. Pada Rabiul Awal 11 H / 632 M, ketika Rasulullah ﷺ wafat, kaum Anshar berkumpul di sini dan bersepakat mengangkat pemimpin dari kalangan mereka. Abu Bakr, Umar bin al-Khattab, dan Abu Ubaidah ibn al-Jarrah RA segera datang. Perdebatan berlangsung tenang namun menentukan: siapa yang layak memegang urusan umat setelah Nabi ﷺ.\n\nUmar bin al-Khattab RA menuturkan jalannya peristiwa ini dalam riwayat Sahih al-Bukhari: Anshar mengajukan Sa'd ibn Ubadah RA, lalu Abu Bakr menjelaskan bahwa kaum Muhajirin adalah kerabat terdekat Nabi ﷺ, dan menawarkan agar kepemimpinan diambil dari salah satu dari dua tokoh Quraisy. Umar lalu membaiat Abu Bakr, disusul seluruh yang hadir, dan baiat umum berlangsung di Masjid Nabawi. Sejak saat itu tempat ini menjadi titik awal kepemimpinan kekhalifahan dalam Islam. Pada masa berikutnya kawasan Saqifah tenggelam dalam permukiman pusat kota, tercatat dalam Tarikh al-Madinah karya Ibn Shabbah dan Wafa' al-Wafa karya Al-Samhudi, dan kini ditata sebagai taman kecil berpagar di antara bangunan kota.",
    "hadithEvidence": [
      {
        "source": "Sahih al-Bukhari",
        "note": "Riwayat panjang khutbah Umar bin al-Khattab RA tentang peristiwa musyawarah di Saqifah Bani Sa'idah dan bai'at Abu Bakr RA."
      }
    ],
    "sirahSources": [
      {
        "source": "Sirah Ibn Hisham",
        "note": "Kronologi peristiwa setelah wafatnya Nabi ﷺ dan pertemuan Anshar di balai Banu Sa'idah."
      },
      {
        "source": "Tarikh al-Tabari",
        "note": "Catatan para sejarawan awal mengenai urutan bai'at dan orang-orang yang hadir."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Situs ini taman berpagar, bukan masjid; tidak ada shalat khusus yang disyariatkan di dalamnya.",
      "Bersiaplah mengamati dari luar pagar bila gerbang dalam sedang ditutup oleh petugas penataan kawasan.",
      "Jaga ketenangan karena lokasi berada di antara permukiman dan jalan kota yang aktif.",
      "Fotografi dari luar pagar diperbolehkan; hindari masuk ke area berbatas tanpa izin."
    ]
  },
  {
    "id": "masjid-al-ghamamah",
    "index": "02",
    "zoneId": "zone-1",
    "category": "mosque",
    "nameId": "Masjid Al-Ghamamah",
    "arabic": "مسجد الغمامة",
    "transliteration": "Masjid al-Ghamāmah",
    "era": "Masa Kenabian (1 H / 622 M); bangunan Utsmaniyah (abad 19 M)",
    "lat": 24.46578,
    "lng": 39.60697,
    "distanceFromHaram": "~460–500 m barat daya Nabawi",
    "walkingFromHaram": true,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "exterior_only",
    "accessBadge": "Pelataran Terbuka / Dalam Terbatas",
    "hours": "Pelataran luar terbuka 24 jam; ruang dalam umumnya terkunci di luar pengelolaan shalat.",
    "bestTime": "Pagi (07.00–09.00) atau menjelang Ashar saat cahaya lembut untuk pelataran batu basalt.",
    "summary": "Musalla terbuka tempat Nabi ﷺ memimpin shalat Id, shalat Istisqa, dan shalat ghaib untuk An-Najasyi, kini berdiri sebagai masjid berkubah putih dari masa Utsmaniyah.",
    "history": "Masjid Al-Ghamamah berdiri di atas tanah lapang yang dahulu menjadi al-Mushalla, tempat terbuka di luar Masjid Nabawi untuk shalat berjamaah besar. Berdasarkan hadis shahih dalam Sahih al-Bukhari dan Sahih Muslim, di lapangan inilah Rasulullah ﷺ memimpin shalat Idul Fitri dan Idul Adha, shalat Istisqa ketika Madinah dilanda kemarau, serta shalat ghaib untuk An-Najasyi, raja Habasyah. Adapun kisah penamaan Al-Ghamamah ('awan') yang menyebut awan menaungi Rasulullah ﷺ saat shalat di sini tidak memiliki sanad yang shahih.\n\nBangunan yang terlihat hari ini berasal dari pembangunan pada masa Sultan Abdulmecid I dari Dinasti Utsmaniyah pada abad ke-19, dengan dinding batu basalt gelap dan kubah putih. Kunjungan ke lokasi ini bersifat mubah untuk pelajaran sejarah (Sirah), bukan untuk mencari keutamaan ibadah khusus ataupun tabarruk.",
    "hadithEvidence": [
      {
        "source": "Sahih al-Bukhari",
        "note": "Rasulullah ﷺ keluar menuju al-Mushalla di luar Masjid Nabawi untuk shalat Id dan shalat Istisqa."
      },
      {
        "source": "Sahih Muslim",
        "note": "Riwayat shalat ghaib yang beliau pimpin untuk An-Najasyi, raja Habasyah."
      }
    ],
    "sirahSources": [
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Identifikasi lokasi al-Mushalla, riwayat penamaan Al-Ghamamah, dan pembangunan awalnya oleh Umar bin Abdul Aziz."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Pelataran luar adalah ruang publik; duduklah dengan tenang dan tidak menghalangi jalur pejalan.",
      "Ruang dalam sering terkunci agar jemaah shalat berjamaah tetap terpusat di Masjid Nabawi.",
      "Bila kebetulan masuk pada waktu shalat, cukup kerjakan shalat tahiyatul masjid secara umum tanpa keyakinan keutamaan khusus."
    ]
  },
  {
    "id": "masjid-al-ijabah",
    "index": "03",
    "zoneId": "zone-1",
    "category": "mosque",
    "nameId": "Masjid Al-Ijabah (Bani Mu'awiyah)",
    "arabic": "مسجد الإجابة",
    "transliteration": "Masjid al-Ijābah",
    "era": "Masa Kenabian (1 H / 622 M)",
    "lat": 24.472,
    "lng": 39.61844,
    "distanceFromHaram": "~580–650 m timur laut Nabawi, utara Al-Baqi'",
    "walkingFromHaram": true,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "prayer_hours",
    "accessBadge": "Buka Waktu Shalat",
    "hours": "Terbuka pada waktu shalat fardhu dan kegiatan jamaah; di luar itu pintu sering ditutup.",
    "bestTime": "Tepat sebelum atau sesudah Dzuhur dan Ashar, saat pintu ruang shalat dibuka.",
    "summary": "Masjid Bani Mu'awiyah tempat Nabi ﷺ berdoa panjang memohon tiga hal bagi umatnya, dua dikabulkan dan satu ditahan.",
    "history": "Masjid Al-Ijabah berdiri di utara kawasan pemakaman Baqi', di bekas perkampungan Bani Mu'awiyah dari kabilah Aws. Namanya diambil dari kata ijabah, pengabulan, karena berkaitan dengan doa panjang Rasulullah ﷺ di tempat ini. Dalam riwayat Sa'd ibn Abi Waqqash RA dikisahkan bahwa Nabi ﷺ singgah di masjid kabilah ini, shalat dua rakaat bersama mereka, lalu bermunajat lama. Beliau memohon tiga hal untuk umatnya: agar tidak dibinasakan dengan kelaparan, agar tidak ditenggelamkan, dan agar tidak dipecah belah oleh pertikaian di antara mereka sendiri.\n\nDua permohonan pertama dikabulkan, sementara permohonan ketiga dibiarkan terbuka sebagai ujian dan ruang perbaikan bagi umat. Riwayat ini menjadikan tempat tersebut dikenal sebagai Masjid Al-Ijabah, dan hingga kini menjadi salah satu masjid kuno di sisi timur laut Nabawi yang masih aktif dipakai shalat. Ibn Shabbah dalam Tarikh al-Madinah dan Al-Samhudi dalam Wafa' al-Wafa mencatat letaknya yang berdekatan dengan jalur menuju Baqi' dan permukiman tua Bani Mu'awiyah. Dari sisi arsitektur, masjid ini telah beberapa kali dibangun ulang, namun posisinya tetap mengikuti petunjuk riwayat.",
    "hadithEvidence": [
      {
        "source": "Sahih Muslim",
        "note": "Hadis Sa'd bin Abi Waqqash RA tentang Rasulullah ﷺ singgah di Masjid Bani Mu'awiyah, shalat dua rakaat, dan berdoa panjang dengan tiga permintaan bagi umatnya."
      }
    ],
    "sirahSources": [
      {
        "source": "Tarikh al-Madinah (Ibn Shabbah)",
        "note": "Catatan masjid-masjid kuno di sisi timur laut Nabawi dan kaitannya dengan permukiman Bani Mu'awiyah."
      },
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Identifikasi lokasi dan riwayat penamaan Masjid Al-Ijabah."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Masjid ini masjid jamaah aktif, bukan situs kunjungan; hormati jemaah yang shalat.",
      "Datanglah mendekati waktu shalat fardhu agar pintu ruang shalat terbuka.",
      "Perempuan yang sedang haid tetap dapat melihat dari area luar tanpa masuk ruang shalat.",
      "Hindari memotret jemaah yang sedang shalat atau berdoa."
    ]
  },
  {
    "id": "masjid-al-suqya",
    "index": "04",
    "zoneId": "zone-1",
    "category": "mosque",
    "nameId": "Masjid Al-Suqya",
    "arabic": "مسجد السقيا",
    "transliteration": "Masjid al-Suqyā",
    "era": "Masa Kenabian (2 H / 624 M); restorasi modern",
    "lat": 24.46086,
    "lng": 39.60014,
    "distanceFromHaram": "~1,3 km barat daya Nabawi, tepi kawasan Al-Anbariyah",
    "walkingFromHaram": true,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "exterior_only",
    "accessBadge": "Lihat Eksterior",
    "hours": "Ruang dalam umumnya tertutup bagi pengunjung; area luar dan pagar dapat dilihat kapan saja.",
    "bestTime": "Pagi atau sore saat cahaya menerpa tiga kubah putihnya.",
    "summary": "Titik pemeriksaan pasukan Badr dan tempat Nabi ﷺ mendoakan keberkahan takaran Madinah, kini berdiri dengan tiga kubah putih hasil restorasi.",
    "history": "Masjid Al-Suqya menandai dua peristiwa besar. Pertama, di tempat ini Rasulullah ﷺ memeriksa pasukan yang akan berangkat ke Badr pada tahun 2 H, mengatur barisan, lalu mengutus kembali beberapa orang yang dinilai belum siap. Kedua, di kawasan ini beliau berdoa memohon keberkahan bagi Madinah beserta takarannya, sha' dan mudd, permohonan yang kemudian menjadi bagian dari doa keberkahan kota. Sumur Al-Suqya sendiri, yang menjadi nama tempat ini, tercatat sebagai salah satu sumur tua pada jalur masuk kota dari arah barat daya.\n\nPada masa Umar bin al-Khattab RA, kawasan ini kembali disebut dalam kisah shalat Istisqa saat kemarau panjang, ketika Umar RA melakukan tawassul syar'i dengan meminta Al-Abbas RA yang masih hidup untuk berdiri berdoa kepada Allah — bukan bertawassul dengan dzat, kedudukan, ataupun kubur orang yang telah wafat (riwayat shahih dalam Sahih al-Bukhari). Ibn Shabbah dan Al-Samhudi mencatat posisi Masjid Al-Suqya di tepi kawasan yang kini dikenal sebagai Al-Anbariyah, dekat jalur kereta Hijaz. Bangunan yang ada sekarang adalah hasil restorasi dengan tiga kubah putih khas gaya Hijaz modern, berdiri rapi di antara bangunan kota. Ruang dalamnya umumnya tidak dibuka untuk umum, sehingga nilai kunjungan terletak pada penanda lokasi dan konteks sejarahnya.",
    "hadithEvidence": [
      {
        "source": "Sahih al-Bukhari & Sahih Muslim",
        "note": "Doa Rasulullah ﷺ agar Allah memberkahi Madinah beserta takaran mudd dan sha'-nya."
      },
      {
        "source": "Sahih al-Bukhari",
        "note": "Riwayat Anas bin Malik RA tentang Umar RA saat kemarau yang melakukan tawassul syar'i dengan meminta Al-Abbas RA (yang masih hidup) untuk berdoa memohon hujan kepada Allah."
      }
    ],
    "sirahSources": [
      {
        "source": "Tarikh al-Madinah (Ibn Shabbah)",
        "note": "Penentuan lokasi Sumur dan Masjid Al-Suqya sebagai tempat inspeksi pasukan Badr."
      },
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Catatan sumur-sumur tua Madinah dan kawasan Al-Anbariyah."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Ruang dalam biasanya tertutup; nikmati dari pagar luar tanpa memaksa masuk.",
      "Sambungkan kunjungan dengan Masjid Al-Anbariyah yang berjarak beberapa ratus meter.",
      "Jalan kaki dari Nabawi melewati jalur kota; gunakan trotoar dan hindari jam sibuk.",
      "Jaga ketenangan karena masjid berada tepat di sisi jalan yang dilalui kendaraan."
    ]
  },
  {
    "id": "hejaz-railway-station",
    "index": "05",
    "zoneId": "zone-1",
    "category": "ottoman_museum",
    "nameId": "Stasiun Kereta Api Hijaz Lama",
    "arabic": "محطة سكة حديد الحجاز",
    "transliteration": "Maḥaṭṭat Sikkat Ḥadīd al-Ḥijāz",
    "era": "Utsmaniyah Akhir (1908 M / 1326 H)",
    "lat": 24.46167,
    "lng": 39.60019,
    "distanceFromHaram": "~1,3 km barat daya Nabawi, kawasan Al-Anbariyah",
    "walkingFromHaram": true,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "temp_closed",
    "accessBadge": "Tutup Renovasi (Interior)",
    "hours": "Museum dan halaman dalam ditutup sementara untuk renovasi dan penataan 2025–2026; fasad luar tetap terlihat.",
    "bestTime": "Saat melintas ke Masjid Al-Anbariyah, pagi atau menjelang Ashar.",
    "summary": "Terminal selatan jalur kereta Hijaz Utsmaniyah yang menghubungkan Damaskus dan Madinah, memangkas perjalanan haji dari 40 hari menjadi sekitar 3 hari.",
    "history": "Stasiun ini adalah ujung selatan jalur Kereta Api Hijaz yang dibangun pada masa Sultan Abdulhamid II. Jalur sepanjang sekitar 1.300 kilometer dari Damaskus hingga Madinah dirancang untuk memangkas perjalanan haji yang sebelumnya memakan sekitar 40 hari dengan kafilah unta menjadi sekitar tiga hari dengan kereta uap. Pembangunan berlangsung bertahap sejak awal abad ke-20, dengan dukungan dana dari dunia Islam, tenaga ahli, dan lokomotif buatan Jerman. Stasiun Madinah diresmikan pada September 1908, bertepatan dengan 1326 H, dan menjadi bangunan paling modern di kota saat itu.\n\nBangunannya didirikan dari batu basalt vulkanik Hijaz yang dipotong rapi, dengan lengkung-lengkung tebal dan ruang peron yang lebar. Jalur ini beroperasi hingga Perang Dunia I, ketika serangan terhadap rel dan jembatan pada 1916–1918 menghentikan layanan secara permanen. Setelah lama terbengkalai, kawasan stasiun ditata sebagai area bersejarah dengan bengkel lokomotif dan gerbong tua sebagai penanda. Al-Samhudi tidak mungkin mencatatnya karena hidup jauh sebelumnya; jejaknya justru tersimpan dalam arsip Utsmaniyah dan kajian sejarah Hijaz modern. Kini interior dan museumnya sedang ditutup untuk proyek renovasi, namun fasad batunya tetap menjadi penanda paling jelas kebesaran proyek transportasi Utsmaniyah di Madinah.",
    "hadithEvidence": [],
    "sirahSources": [
      {
        "source": "Arsip Sejarah Utsmaniyah & Sejarah Modern Hijaz",
        "note": "Pembangunan jalur Damaskus–Madinah 1900–1908, bengkel lokomotif uap Jerman, serta peresmian 1 September 1908."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Gerbang sedang terkunci karena renovasi; cukup amati fasad dari luar dan jangan memanjat pagar.",
      "Bangunan ini bukan tempat ibadah, sehingga tidak ada adab shalat khusus.",
      "Fotografi fasad diperbolehkan, tetapi hindari area kerja proyek dan alat berat.",
      "Sertakan kunjungan ke Masjid Al-Anbariyah yang bersebelahan agar perjalanan tidak sia-sia."
    ]
  },
  {
    "id": "masjid-al-anbariyah",
    "index": "06",
    "zoneId": "zone-1",
    "category": "ottoman_museum",
    "nameId": "Masjid Al-Anbariyah (Al-Hamidiyah)",
    "arabic": "مسجد العنبرية",
    "transliteration": "Masjid al-'Anbariyyah",
    "era": "Utsmaniyah (1908 M / 1326 H)",
    "lat": 24.4616,
    "lng": 39.6017,
    "distanceFromHaram": "~1,3 km barat daya Nabawi, sisi Stasiun Hijaz",
    "walkingFromHaram": true,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "prayer_hours",
    "accessBadge": "Buka Waktu Shalat / Eksterior",
    "hours": "Dibuka pada waktu shalat; di luar jam shalat bagian luar dan serambi tetap dapat dilihat.",
    "bestTime": "Pagi hari saat cahaya rendah menonjolkan ukiran batu gelap-terang pada fasad.",
    "summary": "Masjid gerbang penyambutan jemaah kereta Hijaz, contoh utuh arsitektur batu Utsmaniyah akhir dengan dua menara ramping dan lima kubah.",
    "history": "Masjid Al-Anbariyah dibangun pada 1908 M bersamaan dengan selesainya Stasiun Kereta Hijaz di Madinah atas perintah Sultan Abdulhamid II. Fungsinya jelas: menjadi gerbang ibadah pertama bagi jemaah yang turun dari kereta di Bab al-Anbariyah setelah berhari-hari perjalanan dari Damaskus. Karena itu masjid ini juga dikenal sebagai Al-Hamidiyah, merujuk pada nama sultan. Kompleksnya mencakup ruang wudu, penginapan sementara, dan area tunggu yang menyatu dengan peron stasiun.\n\nSecara arsitektur, masjid ini salah satu contoh paling utuh gaya Utsmaniyah akhir di Madinah: dua menara ramping berbentuk pensil, lima kubah, dan pasangan batu gelap-terang yang diukir pada fasad. Gaya ini berbeda dari masjid Hijaz awal yang hanya memakai basalt polos. Setelah jalur kereta berhenti beroperasi pasca Perang Dunia I, masjid tetap dipakai warga sekitar dan bertahan melewati masa pembangunan kota. Catatan resminya tersimpan dalam arsip arsitektur Utsmaniyah Madinah dan kajian warisan Saudi, bukan dalam kitab Sirah klasik. Kini masjid menjadi jangkar visual kawasan Al-Anbariyah dan tetap aktif untuk shalat berjamaah.",
    "hadithEvidence": [],
    "sirahSources": [
      {
        "source": "Arsip Arsitektur Utsmaniyah Madinah",
        "note": "Dibangun bersamaan dengan Stasiun Al-Anbariyah 1326 H / 1908 M sebagai gerbang penyambutan jemaah jalur kereta."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Datang mendekati waktu shalat bila ingin melihat interior dan kubah dari dalam.",
      "Fasad batu paling fotogenik di cahaya pagi; hindari memotret jemaah dari jarak dekat.",
      "Masjid aktif, jadi jangan berbicara keras atau berkeliling saat jamaah sedang shalat.",
      "Bila hendak shalat, cukup tahiyatul masjid; tidak ada amalan khusus lain yang disyariatkan di sini."
    ]
  },
  {
    "id": "masjid-al-sajdah",
    "index": "07",
    "zoneId": "zone-1",
    "category": "mosque",
    "nameId": "Masjid Al-Sajdah / Al-Syukr (Abu Dzar)",
    "arabic": "مسجد السجدة / أبو ذر الغفاري",
    "transliteration": "Masjid al-Sajdah / Abī Dharr",
    "era": "Masa Kenabian (1 H / 622 M)",
    "lat": 24.47568,
    "lng": 39.61459,
    "distanceFromHaram": "~950 m utara Nabawi, Jl. Abu Dzar",
    "walkingFromHaram": true,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "prayer_hours",
    "accessBadge": "Sering Terkunci di Luar Shalat",
    "hours": "Dibuka pada waktu shalat fardhu; sering terkunci di luar jam tersebut karena pemeliharaan berkala.",
    "bestTime": "Menjelang Dzuhur atau Ashar agar pintu ruang shalat terbuka.",
    "summary": "Masjid kecil di utara Nabawi tempat Nabi ﷺ bersujud panjang sebagai syukur atas kabar keutamaan shalawat.",
    "history": "Masjid Al-Sajdah, juga dikenal sebagai Masjid Al-Syukr dan dinisbatkan kepada Abu Dzar al-Ghifari RA, terletak sekitar 950 meter di utara Masjid Nabawi di tepi jalan yang kini menyandang nama sahabat tersebut. Nama Al-Sajdah dan Al-Syukr merujuk pada sujud panjang yang dilakukan Rasulullah ﷺ di tempat ini sebagai ungkapan syukur. Dalam riwayat disebutkan bahwa Jibril AS datang membawa kabar gembira: siapa yang mengirim shalawat kepada beliau, Allah akan membalasnya dengan sepuluh shalawat. Mendengar itu beliau langsung bersujud dalam waktu yang lama.\n\nRiwayat keutamaan shalawat itu sendiri tercatat dalam Sahih Muslim, sementara kisah panjangnya sujud syukur diriwayatkan melalui jalur Musnad Ahmad dan Sunan Abi Dawud dengan catatan sanad oleh para ulama hadis. Masjidnya berukuran ringkas dan telah beberapa kali dipugar; Al-Samhudi dan Ibn Shabbah menyebut keberadaan masjid di sisi utara kota pada jalur menuju Uhud, yang membantu memastikan posisinya sekarang. Karena kecil dan bukan jalur utama peziarah, tempat ini sering terlewat, padahal letaknya hanya beberapa menit berjalan dari gerbang utara Nabawi.",
    "hadithEvidence": [
      {
        "source": "Sahih Muslim",
        "note": "Keutamaan mengirim shalawat kepada Nabi ﷺ yang dibalas sepuluh kali oleh Allah."
      },
      {
        "source": "Musnad Ahmad",
        "note": "Riwayat sujud syukur panjang Rasulullah ﷺ saat menerima kabar keutamaan shalawat."
      },
      {
        "source": "Sunan Abi Dawud",
        "note": "Jalur riwayat lain tentang peristiwa sujud syukur tersebut, dengan catatan sanad oleh ulama hadis."
      }
    ],
    "sirahSources": [
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Lokasi masjid di sisi utara Nabawi dekat jalur menuju Uhud."
      },
      {
        "source": "Tarikh al-Madinah (Ibn Shabbah)",
        "note": "Pencatatan masjid-masjid kuno di utara kota Madinah."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Tidak disyariatkan melakukan sujud syukur khusus atau shalat khusus dengan keyakinan keutamaan bangunan ini; bila pintu terbuka untuk shalat, cukup tahiyatul masjid secara umum.",
      "Masjid sering terkunci di luar waktu shalat fardhu; bagian luar tetap dapat diamati dari Jl. Abu Dzar.",
      "Jangan mengetuk atau memaksa membuka pintu saat masjid terkunci."
    ]
  },
  {
    "id": "jannat-al-baqi",
    "index": "08",
    "zoneId": "zone-1",
    "category": "sirah_battle",
    "nameId": "Pemakaman Jannatul Baqi' (Baqi' al-Gharqad)",
    "arabic": "البقيع",
    "transliteration": "Jannat al-Baqī'",
    "era": "Masa Kenabian (1 H / 622 M) hingga kini",
    "lat": 24.4669,
    "lng": 39.6164,
    "distanceFromHaram": "Tepat di tenggara Masjid Nabawi",
    "walkingFromHaram": true,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "prayer_hours",
    "accessBadge": "Buka Bakda Subuh & Ashar",
    "hours": "Gerbang dibuka khusus untuk laki-laki pada dua jendela utama: bakda Subuh (~06.00–09.30) dan bakda Ashar hingga menjelang Maghrib (serta sesaat saat prosesi jenazah).",
    "bestTime": "Bakda Subuh saat gerbang baru dibuka dan udara masih sejuk.",
    "summary": "Pemakaman utama Madinah di tenggara Nabawi, tempat sekitar sepuluh ribu sahabat dimakamkan dengan penanda batu vulkanik tanpa hiasan.",
    "history": "Jannatul Baqi', atau Baqi' al-Gharqad, adalah pemakaman utama kaum muslimin di Madinah yang menyatu dengan sisi tenggara Masjid Nabawi. Di dalamnya dimakamkan sekitar sepuluh ribu sahabat, termasuk Utsman ibn Affan RA, Hasan ibn Ali RA, Abbas ibn Abd al-Muttalib RA, para Ummahat al-Mu'minin termasuk Aisyah RA, Fatimah al-Zahra RA, putra Nabi ﷺ Ibrahim, serta Imam Malik ibn Anas. Setiap makam ditandai sederhana dengan batu tanpa bangunan maupun kubah, sesuai Sunnah yang melarang peninggian dan pembangunan di atas kubur.\n\nZiarah kubur ke Baqi' termasuk ziyarah syar'iyyah bagi kaum laki-laki dengan tujuan mengingat akhirat serta mengucapkan salam dan mendoakan ampunan bagi penghuni kubur sebagaimana diajarkan Rasulullah ﷺ dalam Sahih Muslim. Adapun bagi wanita, berdasarkan hadis shahih ('Allah melaknat wanita yang sering berziarah kubur') dan pendapat kuat para ulama Salaf, wanita tidak disyariatkan berziarah kubur — termasuk sengaja mendatangi pagar makam untuk ziarah; mereka cukup mendoakan kaum muslimin dari mana saja tanpa niat ziarah kubur.",
    "hadithEvidence": [
      {
        "source": "Sahih Muslim",
        "note": "Rasulullah ﷺ keluar menuju Baqi' al-Gharqad untuk mendoakan ampunan bagi penghuninya dan mengajarkan lafaz salam ahli kubur: 'Assalamu 'alaikum dara qawmin mu'minin...'"
      },
      {
        "source": "Sunan al-Tirmidhi, Sunan Ibn Majah & Musnad Ahmad",
        "note": "Hadis shahih/hasan: 'Allah melaknat wanita yang sering berziarah kubur' — menjadi landasan ulama Salaf bahwa ziarah kubur disyariatkan bagi laki-laki dan tidak bagi wanita."
      },
      {
        "source": "Sunan Abi Dawud",
        "note": "Hadis Basyir bin al-Khashashiyyah RA tentang adab Sunnah melepas alas kaki saat berjalan di antara makam-makam kaum muslimin."
      }
    ],
    "sirahSources": [
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Peta kawasan makam keluarga Nabi ﷺ dan para sahabat besar di Baqi'."
      },
      {
        "source": "Tarikh al-Madinah (Ibn Shabbah)",
        "note": "Catatan perluasan dan tokoh-tokoh yang dimakamkan di Baqi'."
      }
    ],
    "adabNotes": [
      "Ziyarah syar'iyyah khusus laki-laki untuk mengingat akhirat serta memberi salam dan mendoakan ampunan bagi ahli kubur.",
      "Hukum bagi wanita: wanita tidak disyariatkan berziarah kubur (termasuk sengaja mendatangi pagar untuk ziarah); cukup mendoakan kaum muslimin dari mana saja tanpa niat ziarah kubur.",
      "Melepas alas kaki ketika berjalan di antara makam adalah adab Sunnah (hadis Basyir bin al-Khashashiyyah dalam Sunan Abi Dawud), bukan untuk mencari berkah (tabarruk) dari tanah.",
      "Dilarang keras mengusap pagar atau batu nisan, mengambil tanah/batu, menghadap kubur saat berdoa kepada Allah (hadap kiblat saat berdoa), meminta kepada penghuni kubur (syirik akbar), serta memotret/merekam video."
    ]
  },
  {
    "id": "jaddat-quba",
    "index": "09",
    "zoneId": "zone-2",
    "category": "well_oasis",
    "nameId": "Jaddat Quba (Jalur Pejalan Kaki Quba)",
    "arabic": "جادة قباء",
    "transliteration": "Jāddat Qubā'",
    "era": "Madinah Modern; mengikuti jejak jalan Sabt masa kenabian",
    "lat": 24.4535,
    "lng": 39.6143,
    "distanceFromHaram": "~3 km selatan Nabawi, menghubungkan plasa selatan ke Masjid Quba",
    "walkingFromHaram": true,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "open",
    "accessBadge": "Terbuka 24 Jam",
    "hours": "Jalur pedestrian terbuka 24 jam; lampu dan pedagang paling hidup pada malam hari.",
    "bestTime": "Bakda Subuh atau setelah Isya, saat suhu turun dan jalur ramai dengan keluarga.",
    "summary": "Boulevard pejalan kaki sepanjang sekitar tiga kilometer yang mengikuti kebiasaan Nabi ﷺ berjalan ke Masjid Quba setiap Sabtu.",
    "history": "Jaddat Quba adalah jalur pejalan kaki yang menghubungkan plasa selatan Masjid Nabawi langsung ke Masjid Quba. Rutenya mengikuti arah jalan lama yang dalam Sirah dikenal sebagai jalur menuju perkampungan Quba dan Wadi Ranuna. Rasulullah ﷺ secara rutin mendatangi Masjid Quba setiap hari Sabtu, kadang berjalan kaki dan kadang berkendara, sebagaimana diriwayatkan dalam Sahih al-Bukhari dan Sahih Muslim. Kebiasaan inilah yang membuat koridor ini punya nilai ibadah dan nilai sejarah sekaligus, bukan sekadar jalur wisata.\n\nSetelah revitalisasi kawasan, jalur ini ditata dengan fasad batu Hijaz, bangku beratap, kafe kecil, dan toko kurma, tanpa tekanan bus wisata. Lebarnya memungkinkan keluarga berjalan bersama tanpa berdesakan, dan beberapa titik memiliki peneduh serta air minum. Al-Samhudi mencatat jalur lama penghubung Madinah dengan Quba sebagai bagian dari jaringan jalan kota tua. Bagi peziarah, menempuhnya dengan kaki menghadirkan pengalaman berbeda: jarak yang sama dengan yang dulu dilalui Nabi ﷺ, namun kini dengan trotoar dan lampu.",
    "hadithEvidence": [
      {
        "source": "Sahih al-Bukhari",
        "note": "Rasulullah ﷺ rutin mengunjungi Masjid Quba setiap hari Sabtu, kadang berjalan kaki dan kadang berkendara."
      },
      {
        "source": "Sahih Muslim",
        "note": "Riwayat lain tentang kebiasaan beliau mendatangi Masjid Quba."
      }
    ],
    "sirahSources": [
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Jalur lama penghubung Madinah dengan perkampungan Quba dan Wadi Ranuna."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Jalur ini ruang publik; jaga kebersihan dan jangan duduk melintang menghalangi pejalan.",
      "Bila membawa lansia atau anak kecil, gunakan golf cart di titik naik resmi.",
      "Pakaian tetap sopan meski jalurnya terbuka; banyak keluarga berjalan bersama.",
      "Siapkan air minum; matahari Madinah terasa menyengat setelah pukul 09.00."
    ]
  },
  {
    "id": "masjid-quba",
    "index": "10",
    "zoneId": "zone-2",
    "category": "mosque",
    "nameId": "Masjid Quba",
    "arabic": "مسجد قباء",
    "transliteration": "Masjid Qubā'",
    "era": "Masa Kenabian (1 H / 622 M); perluasan 1986 M",
    "lat": 24.43917,
    "lng": 39.61722,
    "distanceFromHaram": "~3,3 km selatan Nabawi",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "open",
    "accessBadge": "Buka 24 Jam",
    "hours": "Terbuka 24 jam untuk shalat; area perempuan tersedia dan ramai pada malam hari.",
    "bestTime": "Bakda Subuh atau pagi (06.00–09.00) sebelum rombongan bus datang.",
    "summary": "Masjid pertama dalam sejarah Islam, didirikan saat Hijrah dan menjadi tempat shalat yang pahalanya disebut seperti umrah.",
    "history": "Masjid Quba adalah masjid pertama yang didirikan dalam sejarah Islam. Ketika Rasulullah ﷺ tiba di Madinah pada Rabiul Awwal 1 H / 622 M, beliau singgah beberapa hari di rumah Kulthum ibn al-Hidm dari Bani Amr ibn Awf, dan bersama para sahabat meletakkan batu-batu pondasi masjid ini dengan tangan beliau sendiri. Sejumlah riwayat menghubungkannya dengan pujian Allah dalam Surah At-Taubah ayat 108 tentang masjid yang didirikan atas dasar takwa sejak hari pertama. Bangunan awal sangat sederhana: dinding batu, atap pelepah kurma, dan ruang yang cukup untuk jamaah kecil.\n\nDari sinilah tumbuh kebiasaan yang terus hidup: Nabi ﷺ mendatangi Quba setiap Sabtu untuk shalat, kadang dengan berjalan kaki. Dalam riwayat lain disebutkan bahwa siapa yang bersuci di rumahnya lalu mendatangi Masjid Quba dan shalat di dalamnya, ia mendapat pahala seperti pahala umrah. Masjid ini mengalami perluasan besar pada 1986 M, namun mempertahankan ciri empat menara putih dan pelataran yang terang. Ibn Shabbah dan Al-Samhudi mencatat riwayat pembangunan pondasi pertamanya. Hingga hari ini Quba menjadi titik jangkar bagi sumur-sumur dan masjid kecil di sekitarnya, termasuk Bir Aris dan Masjid Al-Jum'ah.",
    "hadithEvidence": [
      {
        "source": "Sahih al-Bukhari",
        "note": "Kebiasaan Nabi ﷺ berkunjung ke Masjid Quba setiap Sabtu."
      },
      {
        "source": "Sahih Muslim",
        "note": "Riwayat kunjungan rutin beliau ke Masjid Quba."
      },
      {
        "source": "Sunan Ibn Majah",
        "note": "Barangsiapa bersuci di rumahnya lalu mendatangi Masjid Quba dan shalat di dalamnya, baginya pahala seperti pahala umrah."
      },
      {
        "source": "Sunan al-Nasa'i",
        "note": "Riwayat serupa tentang keutamaan shalat di Masjid Quba setelah bersuci dari rumah."
      }
    ],
    "sirahSources": [
      {
        "source": "Sirah Ibn Hisham",
        "note": "Riwayat kedatangan Nabi ﷺ di Quba dan pembangunan pondasi pertama masjid."
      },
      {
        "source": "Tarikh al-Madinah (Ibn Shabbah)",
        "note": "Keterkaitan Masjid Quba dengan Surah At-Taubah ayat 108 dan riwayat pembangunannya."
      }
    ],
    "adabNotes": [
      "Ziyarah syar'iyyah: berwudhulah sejak dari penginapan/hotel sebelum berangkat, lalu shalat dua rakaat di Masjid Quba untuk meraih keutamaan pahala seperti umrah (Sunan Ibn Majah & Sunan al-Nasa'i, shahih).",
      "Disunnahkan pula mengunjunginya pada hari Sabtu (berjalan kaki atau berkendara) mengikuti kebiasaan Rasulullah ﷺ dalam Sahih al-Bukhari dan Sahih Muslim.",
      "Buka 24 jam dengan area shalat terpisah untuk laki-laki dan perempuan; paling tenang bakda Subuh atau bakda Isya.",
      "Dilarang melakukan tabarruk dengan mengusap dinding, pilar, atau mimbar masjid."
    ]
  },
  {
    "id": "bir-al-khatim",
    "index": "11",
    "zoneId": "zone-2",
    "category": "well_oasis",
    "nameId": "Sumur Al-Khatim (Bir Aris)",
    "arabic": "بئر الخاتم / بئر أريس",
    "transliteration": "Bi'r al-Khātim / Bi'r Arīs",
    "era": "Masa Kenabian & Khulafaur Rasyidin (1–4 H)",
    "lat": 24.43892,
    "lng": 39.61664,
    "distanceFromHaram": "~38 m barat Masjid Quba",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "exterior_only",
    "accessBadge": "Titik Penanda Pelataran",
    "hours": "Titik lokasi berada di pelataran barat Masjid Quba yang terbuka; lubang sumur sendiri sudah ditutup.",
    "bestTime": "Setelah shalat di Masjid Quba, saat pelataran belum penuh kendaraan.",
    "summary": "Sumur di sisi barat Masjid Quba, tempat Nabi ﷺ duduk di tepi batu dan mengabarkan surga kepada tiga khalifah, serta tempat cincin peraknya hilang.",
    "history": "Bir Aris, atau Bir al-Khatim, terletak hanya sekitar 38 meter di barat bangunan utama Masjid Quba. Dua peristiwa besar tercatat di tempat ini. Pertama, Rasulullah ﷺ duduk di tepi sumur dengan kaki menjuntai ke dalam, sementara Abu Musa al-Asy'ari RA menjaga pintu. Satu per satu sahabat datang, dan beliau mengabarkan kabar gembira tentang surga kepada Abu Bakr, Umar, dan Utsman RA, dengan catatan khusus tentang ujian yang akan menimpa Utsman. Kedua, cincin perak beliau yang menjadi cap surat menyurat jatuh ke dalam sumur ini pada masa kekhalifahan Utsman, dan tidak pernah ditemukan kembali.\n\nRiwayat kedua peristiwa itu bersumber dari Sahih al-Bukhari dan Sahih Muslim, dan letak sumur di sisi barat Quba dijelaskan Al-Samhudi dalam Wafa' al-Wafa. Karena posisinya sangat dekat dengan masjid, kawasan ini menyatu dengan perluasan pelataran barat sehingga lubang sumurnya kini ditutup dan hanya tersisa titik penanda. Meski demikian, berhenti sejenak di lokasi aslinya tetap bermakna: di sinilah tiga sahabat utama menerima kabar yang mengubah cara mereka memandang ujian. Tidak ada bangunan khusus yang perlu dikunjungi, hanya ruang terbuka di antara masjid dan jalur pejalan.",
    "hadithEvidence": [
      {
        "source": "Sahih al-Bukhari",
        "note": "Hadis Abu Musa al-Asy'ari RA tentang duduk Nabi ﷺ di tepi sumur Aris dan kabar gembira surga bagi Abu Bakr, Umar, serta Utsman RA."
      },
      {
        "source": "Sahih Muslim",
        "note": "Riwayat serupa tentang tiga kabar gembira tersebut beserta ujian yang menimpa Utsman RA."
      },
      {
        "source": "Sahih al-Bukhari",
        "note": "Riwayat jatuhnya cincin Nabi ﷺ ke dalam sumur pada masa kekhalifahan Utsman RA."
      }
    ],
    "sirahSources": [
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Deskripsi letak Sumur Aris tepat di sisi barat Masjid Quba."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Anti-tabarruk: tidak ada keyakinan berkah khusus pada air sumur, tanah, atau pohon kurma di situs ini — air yang memiliki keutamaan syar'i hanyalah air Zamzam. Kunjungan murni wisata sejarah dan edukasi.",
      "Lubang sumur sudah ditutup dan menyatu dengan pelataran; jangan mencoba menggali atau mencari sisa sumur.",
      "Cukup berdiri di titik penanda dan renungkan riwayatnya tanpa ritual khusus.",
      "Jangan menghalangi jalur masuk jemaah ke Masjid Quba saat berfoto.",
      "Perhatikan kendaraan di area pelataran yang juga dipakai untuk turun jemaah."
    ]
  },
  {
    "id": "masjid-bani-unayf",
    "index": "12",
    "zoneId": "zone-2",
    "category": "mosque",
    "nameId": "Masjid Bani Unayf (Masjid Musabbih)",
    "arabic": "مسجد بني أنيف",
    "transliteration": "Masjid Banī Unayf",
    "era": "Masa Kenabian (1 H / 622 M); restorasi modern",
    "lat": 24.43571,
    "lng": 39.61544,
    "distanceFromHaram": "~500 m barat daya Masjid Quba, kawasan Al-Usbah",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "open",
    "accessBadge": "Restorasi Terbuka",
    "hours": "Terbuka pada siang hari setelah restorasi; kadang dikunci pada malam hari.",
    "bestTime": "Pagi atau sore, saat batu basal terasa sejuk dan kawasan sangat sepi.",
    "summary": "Masjid kecil di Al-Usbah tempat Nabi ﷺ menjenguk Talhah ibn al-Bara' RA yang sakit dan mendoakannya.",
    "history": "Masjid Bani Unayf berada di kawasan Al-Usbah, sekitar 500 meter barat daya Masjid Quba. Tempat ini menandai kunjungan Rasulullah ﷺ kepada Talhah ibn al-Bara' RA, seorang sahabat muda dari Bani Unayf yang jatuh sakit. Beliau datang menjenguk, shalat di tempat itu, lalu mendoakan kesembuhan dan memuji kesetiaan Talhah. Kisah ini tercatat dalam Al-Isabah karya Ibn Hajar dan disebutkan pula oleh Ibn Shabbah serta Al-Samhudi ketika membahas masjid-masjid di perkampungan sekitar Quba.\n\nSetelah restorasi, masjid ini tampil bersih dengan batu basal Harrah gelap dan pelataran terbuka yang memperlihatkan jejak denah lamanya. Ukurannya kecil, jauh dari jalur bus wisata, dan hampir selalu sepi. Karena tidak ada hadis sahih yang secara khusus menyebut keutamaan ibadah di sini, nilai kunjungannya adalah nilai sejarah dan nilai keteladanan: seorang pemimpin yang menyempatkan menjenguk sahabat mudanya di tengah tekanan tugas kenabian. Dari sini, perjalanan bisa dilanjutkan ke Bustan Al-Mustazil yang berjarak beberapa menit berjalan kaki.",
    "hadithEvidence": [],
    "sirahSources": [
      {
        "source": "Al-Isabah (Ibn Hajar)",
        "note": "Kisah kunjungan Nabi ﷺ kepada Thalhah bin al-Bara' RA dan shalat beliau di perkampungan Bani Unayf."
      },
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Pencatatan masjid di kawasan Al-Usbah dan letaknya terhadap Quba."
      },
      {
        "source": "Tarikh al-Madinah (Ibn Shabbah)",
        "note": "Daftar masjid kuno di sekitar perkampungan Quba."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Kawasan ini permukiman tenang; jangan bersuara keras atau memutar musik.",
      "Jangan masuk ke halaman rumah warga sekitar saat mencari sudut foto.",
      "Bila masjid terkunci, cukup shalat di area luar tanpa memaksakan masuk.",
      "Bawa alas duduk sendiri karena fasilitas di sini minimal."
    ]
  },
  {
    "id": "masjid-al-fadikh",
    "index": "13",
    "zoneId": "zone-2",
    "category": "mosque",
    "nameId": "Masjid Al-Fadikh (Masjid Al-Syams)",
    "arabic": "مسجد الفضيخ / الشمس",
    "transliteration": "Masjid al-Faḍīkh / al-Shams",
    "era": "Masa Kenabian (4 H / 625 M)",
    "lat": 24.4383,
    "lng": 39.62411,
    "distanceFromHaram": "~1 km timur Masjid Quba, Wadi Mudhainab / Al-Awali",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "exterior_only",
    "accessBadge": "Situs Sejarah / Lihat Luar",
    "hours": "Situs di kawasan perkebunan Al-Awali; akses mengikuti jam kegiatan setempat dan sering hanya dapat dilihat dari luar.",
    "bestTime": "Pagi hari saat jalur perkebunan masih teduh.",
    "summary": "Masjid di Wadi Mudhainab yang terkait pengepungan Bani Nadir dan momen pengharaman khamr, ketika fadikh ditumpahkan ke tanah.",
    "history": "Masjid Al-Fadikh, juga disebut Masjid Al-Syams, berada di kawasan Wadi Mudhainab dan Al-Awali, sekitar satu kilometer di timur Masjid Quba. Dua peristiwa Sirah besar terkait dengan tempat ini. Pertama, pada pengepungan Bani Nadir tahun 4 H, Rasulullah ﷺ shalat di lokasi ini selama beberapa malam ketika pasukan muslim mengepung benteng Yahudi Bani Nadir setelah percobaan pembunuhan terhadap beliau terbongkar. Kedua, tempat ini dikaitkan dengan pengumuman terakhir tentang pengharaman khamr, ketika para sahabat yang mendengar seruan itu langsung menumpahkan fadikh, minuman hasil rendaman kurma, ke tanah.\n\nRiwayat penumpahan minuman itu datang dari Anas ibn Malik RA dalam Sahih al-Bukhari dan Sahih Muslim: ketika penyeru mengumumkan larangan khamr di jalan-jalan Madinah, kaum muslimin segera membuang isi wadah mereka hingga mengalir di lorong-lorong kota. Nama Al-Fadikh melekat pada tempat ini karena peristiwa tersebut. Al-Samhudi dan Ibn Shabbah menetapkan lokasinya di kawasan perkebunan Bani Nadir yang kini menjadi bagian Al-Awali, wilayah pertanian kurma di timur Quba. Bangunannya sederhana dan lingkungannya masih perkampungan, sehingga kunjungan di sini lebih tepat dipahami sebagai penelusuran titik sejarah daripada ziarah bangunan.",
    "hadithEvidence": [
      {
        "source": "Sahih al-Bukhari",
        "note": "Kisah Anas bin Malik RA tentang penumpahan minuman fadikh ketika pengumuman pengharaman khamr diserukan di Madinah."
      },
      {
        "source": "Sahih Muslim",
        "note": "Riwayat serupa tentang para sahabat yang langsung menumpahkan khamr setelah mendengar larangan."
      }
    ],
    "sirahSources": [
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Penetapan lokasi Masjid Al-Fadikh di kawasan perkebunan Bani Nadir dan Al-Awali."
      },
      {
        "source": "Tarikh al-Madinah (Ibn Shabbah)",
        "note": "Catatan masjid kuno di Wadi Mudhainab dan kaitannya dengan peristiwa pengepungan Bani Nadir."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Lokasi berada di lingkungan warga; jaga ketenangan dan hormati privasi rumah penduduk.",
      "Jangan memetik hasil kebun kurma di sekitar situs tanpa izin pemilik.",
      "Bila bangunan tertutup, cukup amati dari jalan tanpa memanjat pagar.",
      "Hindari datang pada jam istirahat siang karena kawasan perkebunan hampir sepi total."
    ]
  },
  {
    "id": "bir-ghars",
    "index": "14",
    "zoneId": "zone-2",
    "category": "well_oasis",
    "nameId": "Sumur Ghars (Bir Ghars)",
    "arabic": "بئر غرس",
    "transliteration": "Bi'r Ghars",
    "era": "Masa Kenabian (1 H / 622 M)",
    "lat": 24.44519,
    "lng": 39.62722,
    "distanceFromHaram": "~1,4 km timur laut Masjid Quba, Al-Awali",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "open",
    "accessBadge": "Terbuka / Cek Jam Gerbang",
    "hours": "Area sumur terbuka dengan jalur batu dan penerangan; gerbang kadang dibatasi pada jam tertentu.",
    "bestTime": "Sore hingga malam (~16.00–23.00) atau pagi sebelum terik.",
    "summary": "Sumur kesukaan Nabi ﷺ di kebun Sa'd ibn Khaythamah RA, yang airnya disebut dalam wasiat menjelang wafat beliau.",
    "history": "Sumur Ghars terletak di Al-Awali, sekitar 1,4 kilometer timur laut Masjid Quba, di tanah milik sahabat Sa'd ibn Khaythamah RA. Dalam riwayat Sirah, air sumur ini termasuk yang paling disukai Rasulullah ﷺ, dan beliau disebut meminta agar dimandikan dengan air dari sumur ini menjelang wafat. Sumur ini juga terkait dengan kebun kurma yang menjadi bagian dari kehidupan sehari-hari kota Madinah pada masa awal Islam, ketika air tawar adalah komoditas paling berharga.\n\nRiwayat wasiat tujuh geriba air dari Sumur Ghars datang melalui Sunan Ibn Majah dalam jalur Ali ibn Abi Thalib RA; sebagian ulama menilai sanadnya hasan dan sebagian memperbincangkannya, sehingga para penulis Sirah menyebutnya sebagai riwayat terkenal tanpa menetapkannya sebagai hadis sahih. Al-Samhudi dan Ibn Shabbah mencatat kisah air tawar Sumur Ghars dan kaitannya dengan rumah Sa'd ibn Khaitsamah. Kini kawasan sumur ditata dengan jalur batu, lampu, dan papan sejarah dua bahasa, menjadikannya salah satu titik paling nyaman di rute Al-Awali untuk berhenti sejenak dan membaca.",
    "hadithEvidence": [
      {
        "source": "Sunan Ibn Majah",
        "note": "Riwayat Ali bin Abi Thalib RA tentang wasiat Rasulullah ﷺ agar dimandikan dengan tujuh geriba air dari Sumur Ghars; sebagian ulama menilai sanadnya hasan dan sebagian memperbincangkannya."
      }
    ],
    "sirahSources": [
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Kisah air tawar Sumur Ghars dan keterkaitannya dengan rumah Sa'd bin Khaitsamah."
      },
      {
        "source": "Tarikh al-Madinah (Ibn Shabbah)",
        "note": "Catatan sumur-sumur Al-Awali dan pemiliknya pada masa awal Islam."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Anti-tabarruk: tidak ada keyakinan berkah khusus pada air sumur, tanah, atau pohon kurma di situs ini — air yang memiliki keutamaan syar'i hanyalah air Zamzam. Kunjungan murni wisata sejarah dan edukasi.",
      "Situs ini area luar ruang; tidak ada ritual khusus selain berdoa dan merenung dengan tenang.",
      "Jangan mengambil air atau menimba tanpa izin pengelola.",
      "Datanglah saat terang atau ketika lampu jalur menyala; permukaan batu bisa licin setelah hujan.",
      "Periksa kondisi gerbang setempat karena perawatan mendadak bisa menutup akses."
    ]
  },
  {
    "id": "bir-athq-mustazil",
    "index": "15",
    "zoneId": "zone-2",
    "category": "well_oasis",
    "nameId": "Sumur 'Adzq & Bustan Al-Mustazil",
    "arabic": "بئر عذق / بستان المستظل",
    "transliteration": "Bi'r 'Adhq / Bustān al-Mustaẓill",
    "era": "Masa Kenabian (1 H / 622 M); revitalisasi modern",
    "lat": 24.43137,
    "lng": 39.61206,
    "distanceFromHaram": "~950 m barat daya Masjid Quba, Al-Usbah",
    "walkingFromHaram": false,
    "costType": "paid",
    "costLabel": "~19 SAR",
    "costSar": 19,
    "accessStatus": "open",
    "accessBadge": "Tiket ~19 SAR / 2 Sesi",
    "hours": "Dua sesi harian: 06.00–13.30 dan 16.00–23.30; tiket dibeli di lokasi atau kanal resmi.",
    "bestTime": "Sesi pagi (06.00–09.00) saat naungan kurma paling teduh dan pengunjung masih sedikit.",
    "summary": "Kebun kurma berteduh di Al-Usbah tempat Nabi ﷺ dan Abu Bakr RA beristirahat serta minum saat tiba di pinggiran Quba dalam perjalanan Hijrah.",
    "history": "Bustan Al-Mustazil adalah kebun kurma di Al-Usbah, sekitar 950 meter barat daya Masjid Quba, dekat Masjid Bani Unayf. Di dalamnya terdapat Sumur 'Adhq. Riwayat Sirah mengenali kebun ini sebagai tempat Rasulullah ﷺ dan Abu Bakr al-Siddiq RA berhenti di bawah naungan pohon kurma dan meminum air yang sejuk ketika rombongan Hijrah tiba di pinggiran Quba pada tahun 1 H. Dalam riwayat tersebut, ketika bayangan bergeser dan matahari mulai menyengat, Abu Bakr berdiri menaungi beliau dengan selendangnya.\n\nPeristiwa itu tercatat dalam Sahih al-Bukhari sebagai bagian dari kisah Hijrah, dan menjadi salah satu adegan paling manusiawi dalam Sirah: dua orang dalam perjalanan panjang, beristirahat di bawah kurma, dengan bayangan yang terus bergeser. Identifikasi kebun Al-Mustazil dan Sumur 'Adzq di Al-Usbah merujuk pada Wafa' al-Wafa serta dokumentasi warisan sejarah AlSirah. Kini kawasan ini dikelola sebagai situs wisata sejarah terkurasi dengan tiket masuk sekitar 19 SAR per orang, jalur yang tertata, dan papan penjelasan, sehingga pengunjung dapat memahami konteks tempat tanpa merusak kebun yang masih produktif.",
    "hadithEvidence": [
      {
        "source": "Sahih al-Bukhari",
        "note": "Riwayat Hijrah tentang Rasulullah ﷺ dan Abu Bakr RA berteduh di bawah naungan pohon kurma saat tiba di Quba, dan Abu Bakr menaungi beliau dengan selendangnya saat bayangan bergeser."
      }
    ],
    "sirahSources": [
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Identifikasi kebun dan sumur di kawasan Al-Usbah pada jalur masuk dari arah Quba."
      },
      {
        "source": "AlSirah Historical Heritage Documentation",
        "note": "Identifikasi kebun Al-Mustazil dan Sumur 'Adzq di Al-Usbah."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Anti-tabarruk: tidak ada keyakinan berkah khusus pada air sumur, tanah, atau pohon kurma di situs ini — air yang memiliki keutamaan syar'i hanyalah air Zamzam. Kunjungan murni wisata sejarah dan edukasi.",
      "Tiket ~19 SAR per orang; simpan bukti pembelian dan ikuti jalur yang ditandai.",
      "Kebun masih produktif; jangan memetik buah atau mematahkan pelepah kurma.",
      "Patuhi aturan fotografi pengelola dan jangan masuk area kebun di luar jalur.",
      "Bawa uang tunai selain kartu karena koneksi pembayaran bisa lambat di titik ini."
    ]
  },
  {
    "id": "salman-al-farsi-farm",
    "index": "16",
    "zoneId": "zone-2",
    "category": "well_oasis",
    "nameId": "Kebun Kurma Salman Al-Farisi",
    "arabic": "مزرعة سلمان الفارسي",
    "transliteration": "Mazra'at Salmān al-Fārisī",
    "era": "Masa Kenabian (1–5 H / 622–627 M)",
    "lat": 24.4446,
    "lng": 39.6326,
    "distanceFromHaram": "~1,7 km timur laut Masjid Quba, Al-Awali dekat Bir al-Fuqayr",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "open",
    "accessBadge": "Kebun Terbuka / Siang Hari",
    "hours": "Kebun aktif; paling tepat dikunjungi pada jam kerja petani, pagi hingga sore.",
    "bestTime": "Pagi (07.00–09.30) atau sore setelah Ashar saat penyiraman kebun.",
    "summary": "Oase kurma di Al-Awali yang terkait kisah pembebasan Salman al-Farisi RA, ketika Nabi ﷺ sendiri menanam bibit kurma penebus kemerdekaannya.",
    "history": "Kebun kurma di Al-Awali ini dikaitkan dengan kisah pembebasan Salman al-Farisi RA, salah satu sahabat dengan perjalanan pencarian kebenaran paling panjang dalam Sirah. Salman berasal dari Persia, berpindah dari satu guru ke guru lain hingga akhirnya bertemu Rasulullah ﷺ di Madinah. Sebagai hamba yang berstatus mukatab, ia diwajibkan menebus kebebasannya dengan sejumlah harta, termasuk tiga ratus bibit kurma dan empat puluh uqiyah emas menurut riwayat yang masyhur.\n\nKisahnya menyebut bahwa Rasulullah ﷺ memerintahkan para sahabat membantu menyiapkan bibit, lalu menanamnya dengan tangan beliau sendiri satu per satu, dan dalam riwayat lain disebutkan beliau mengumpulkan emas untuk melunasi sisanya. Riwayat panjang ini tercatat dalam Musnad Ahmad dan menjadi salah satu kisah paling banyak diriwayatkan tentang kesetiaan sahabat. Sirah Ibn Hisham dan Wafa' al-Wafa menempatkan kebun tersebut di kawasan Al-Awali dekat Sumur al-Fuqayr. Sampai sekarang kawasan ini masih berupa kebun kurma yang berbuah, bukan situs museum, sehingga nuansa yang dirasakan adalah pertanian Madinah yang sesungguhnya.",
    "hadithEvidence": [
      {
        "source": "Musnad Ahmad",
        "note": "Riwayat panjang kisah pencarian kebenaran Salman al-Farisi RA hingga penanaman tiga ratus bibit kurma bersama Rasulullah ﷺ untuk menebus kebebasannya."
      }
    ],
    "sirahSources": [
      {
        "source": "Sirah Ibn Hisham",
        "note": "Kisah Salman al-Farisi RA dan perjanjian pembebasan dengan tuannya."
      },
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Lokasi kebun di kawasan Al-Awali dekat Sumur al-Fuqayr."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Anti-tabarruk: tidak ada keyakinan berkah khusus pada air sumur, tanah, atau pohon kurma di situs ini — air yang memiliki keutamaan syar'i hanyalah air Zamzam. Kunjungan murni wisata sejarah dan edukasi.",
      "Masuk gratis, tetapi ini kebun kerja; minta izin sebelum masuk lebih dalam dari jalan kebun.",
      "Jangan memetik buah tanpa izin penjaga, meski hanya untuk mencoba.",
      "Tidak ada kewajiban membeli kurma; cukup berterima kasih bila ditawari.",
      "Gunakan alas kaki tertutup karena tanah kebun dan saluran irigasi bisa becek."
    ]
  },
  {
    "id": "masjid-al-jumah",
    "index": "17",
    "zoneId": "zone-2",
    "category": "mosque",
    "nameId": "Masjid Al-Jum'ah (Bani Salim)",
    "arabic": "مسجد الجمعة",
    "transliteration": "Masjid al-Jumu'ah",
    "era": "Masa Kenabian (1 H / 622 M)",
    "lat": 24.4455,
    "lng": 39.61533,
    "distanceFromHaram": "~750 m utara Masjid Quba, Wadi Ranuna",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "open",
    "accessBadge": "Masjid Aktif",
    "hours": "Terbuka untuk shalat lima waktu dan sangat ramai pada shalat Jumat.",
    "bestTime": "Pagi saat pulang dari Quba, atau ikut shalat Jumat bila jadwal memungkinkan.",
    "summary": "Tempat Nabi ﷺ menunaikan shalat Jumat pertama dalam hidupnya bersama sekitar seratus sahabat dari Bani Salim ibn Awf.",
    "history": "Masjid Al-Jum'ah berdiri di Wadi Ranuna, sekitar 750 meter di utara Masjid Quba pada koridor kembali menuju Masjid Nabawi. Tempat ini menandai peristiwa penting dalam Hijrah: setelah beberapa hari di Quba, Rasulullah ﷺ berangkat menuju Madinah pada hari Jumat, dan ketika masuk waktu Jumat di lembah milik Bani Salim ibn Awf, beliau berhenti, berkhotbah, lalu memimpin shalat Jumat pertama dalam hidupnya bersama sekitar seratus sahabat. Sejak itu Jumat menjadi penanda identitas sosial kaum muslimin di kota baru.\n\nRiwayat keberangkatan dari Quba pada hari Jumat dan berhentinya beliau di lembah Bani Salim bin Auf dicatat dalam Sirah Ibn Hisham, Tarikh al-Madinah, dan Wafa' al-Wafa. Masjidnya kini berupa bangunan berkubah putih yang terawat, berada persis di jalur pulang dari Quba ke Nabawi sehingga mudah disinggahi tanpa transportasi tambahan. Tidak ada hadis sahih yang menyebut keutamaan ibadah khusus di sini, sehingga posisinya adalah posisi sejarah: titik ketika perjalanan Hijrah berubah menjadi kehidupan sosial sebuah umat, dengan khutbah Jumat pertama sebagai penandanya.",
    "hadithEvidence": [],
    "sirahSources": [
      {
        "source": "Sirah Ibn Hisham",
        "note": "Riwayat keberangkatan Nabi ﷺ dari Quba pada hari Jumat, tiba di lembah Bani Salim bin Auf saat masuk waktu Jumat, lalu berkhotbah dan shalat Jumat pertama."
      },
      {
        "source": "Tarikh al-Madinah (Ibn Shabbah)",
        "note": "Catatan masjid Jumat pertama dan lokasinya di Wadi Ranuna."
      },
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Penetapan lokasi Masjid Bani Salim bin Auf sebagai Masjid Al-Jum'ah."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Masjid aktif; bila datang di luar waktu shalat, jangan mengganggu petugas yang bersiap.",
      "Pada shalat Jumat, jangan memotret jemaah dan jangan masuk setelah khotbah dimulai.",
      "Cukup tahiyatul masjid bila berkunjung singkat; tidak ada amalan khusus lain yang disyariatkan.",
      "Lokasi berada di jalur pulang Quba; berhentilah di titik parkir dan tidak menyeberang sembarangan."
    ]
  },
  {
    "id": "masjid-al-dir",
    "index": "18",
    "zoneId": "zone-3",
    "category": "sirah_battle",
    "nameId": "Masjid Al-Dir' (Al-Syaikhain)",
    "arabic": "مسجد الدرع / الشيخين",
    "transliteration": "Masjid al-Dir' / al-Shaykhayn",
    "era": "Masa Kenabian (3 H / 625 M)",
    "lat": 24.4894,
    "lng": 39.6088,
    "distanceFromHaram": "~2,5 km utara Nabawi, awal Jl. Sayyid al-Syuhada",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "open",
    "accessBadge": "Situs Jalur Uhud",
    "hours": "Terbuka mengikuti jam masjid dan jalur pejalan; area luar selalu dapat dilihat.",
    "bestTime": "Bakda Subuh (06.00–07.30) sebagai titik awal tur Uhud.",
    "summary": "Perkemahan pasukan Madinah pada malam sebelum Uhud, tempat Nabi ﷺ memakai baju besi dan memeriksa para pemuda yang ingin ikut perang.",
    "history": "Masjid Al-Dir', juga dikenal sebagai Al-Syaikhain, menandai titik perkemahan pasukan muslim pada malam sebelum Perang Uhud di Syawal 3 H / 625 M. Letaknya sekitar 2,5 kilometer di utara Masjid Nabawi, di awal jalan yang kini bernama Sayyid al-Syuhada. Di tempat ini Rasulullah ﷺ shalat Maghrib hingga Fajr bersama pasukan, memakai dan melepas baju besi, serta memeriksa kesiapan pasukan sebelum bergerak ke utara. Nama Al-Dir' berarti baju besi, merujuk pada peristiwa tersebut.\n\nPemeriksaan itu menjadi salah satu adegan paling mencolok dalam Sirah: Abdullah ibn Umar RA mengisahkan bahwa ia diajukan kepada Nabi ﷺ pada usia empat belas tahun dan belum diizinkan ikut, sementara beberapa pemuda lain seperti Samurah ibn Jundab dan Rafi' ibn Khadij RA diperbolehkan karena dianggap mampu. Riwayat ini tercatat dalam Sahih al-Bukhari dan Sahih Muslim. Sirah Ibn Hisham dan catatan sejarah Madinah dalam Wafa' al-Wafa mencatat asal penamaan masjid serta posisi Al-Syaikhain pada jalur menuju Uhud. Memulai tur Uhud dari sini membuat alur perjalanan mengikuti urutan kejadian, bukan sekadar mendatangi medan tempur.",
    "hadithEvidence": [
      {
        "source": "Sahih al-Bukhari",
        "note": "Riwayat Abdullah bin Umar RA bahwa ia diajukan kepada Nabi ﷺ saat Perang Uhud pada usia empat belas tahun dan belum diizinkan ikut."
      },
      {
        "source": "Sahih Muslim",
        "note": "Riwayat serupa tentang penyaringan pemuda dalam pasukan Uhud."
      }
    ],
    "sirahSources": [
      {
        "source": "Sirah Ibn Hisham",
        "note": "Perkemahan pasukan di Al-Syaikhain dan persiapan menuju Uhud."
      },
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Asal penamaan Masjid Al-Dir' dan letaknya di jalur Uhud."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Mulailah tur Uhud dari sini agar alur kronologis, bukan langsung ke medan utama.",
      "Kawasan jalan ramai kendaraan; gunakan trotoar saat berjalan ke arah utara.",
      "Bila ingin shalat, cukup tahiyatul masjid; tidak ada amalan khusus untuk situs ini.",
      "Bawa air dan topi karena hampir seluruh jalur Uhud tanpa peneduh panjang."
    ]
  },
  {
    "id": "masjid-al-mustarah",
    "index": "19",
    "zoneId": "zone-3",
    "category": "mosque",
    "nameId": "Masjid Al-Mustarah (Bani Haritsah)",
    "arabic": "مسجد المستراح / بني حارثة",
    "transliteration": "Masjid al-Mustarāḥ",
    "era": "Masa Kenabian (3–5 H / 625–627 M)",
    "lat": 24.4918,
    "lng": 39.6097,
    "distanceFromHaram": "~300 m utara Masjid Al-Dir', Jl. Sayyid al-Syuhada",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "open",
    "accessBadge": "Masjid Aktif",
    "hours": "Terbuka pada waktu shalat; bangunan ber-AC dan aktif dipakai jemaah sekitar.",
    "bestTime": "Antara 07.00–09.00 saat melanjutkan jalur Uhud dengan berjalan kaki.",
    "summary": "Tempat Nabi ﷺ beristirahat dan shalat di perkampungan Bani Haritsah, pada jalur yang juga menjadi garis pertahanan Khandaq.",
    "history": "Masjid Al-Mustarah berada sekitar tiga ratus meter di utara Masjid Al-Dir' pada jalan yang sama menuju Uhud. Nama Al-Mustarah berarti tempat beristirahat, merujuk pada peristiwa ketika Rasulullah ﷺ berhenti untuk melepas lelah dan shalat di perkampungan Bani Haritsah dalam rangkaian peristiwa Uhud, yang oleh sebagian riwayat dikaitkan dengan perjalanan pulang dari medan pertempuran. Kawasan ini termasuk permukiman tua Bani Haritsah yang berbatasan langsung dengan jalur utara kota.\n\nSelain terkait Uhud, kawasan di sekitar masjid ini juga berada pada garis pertahanan yang digali saat Perang Khandaq tahun 5 H, ketika parit dibentangkan di sisi utara Madinah untuk menahan pasukan sekutu. Riwayat istirahat Nabi ﷺ di kampung Bani Haritsah dicatat Al-Samhudi dalam Wafa' al-Wafa dan Ibn Shabbah dalam Tarikh al-Madinah. Bangunan masjidnya kini modern, ber-AC, dengan kubah putih yang menonjol dari jalan. Karena letaknya persis di jalur menuju medan Uhud, tempat ini paling berguna sebagai titik jeda sebelum menempuh sekitar 1,2 kilometer terakhir ke lereng Jabal Rumat.",
    "hadithEvidence": [],
    "sirahSources": [
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Riwayat istirahat Nabi ﷺ di kampung Bani Haritsah pada peristiwa Uhud."
      },
      {
        "source": "Tarikh al-Madinah (Ibn Shabbah)",
        "note": "Catatan permukiman Bani Haritsah dan masjidnya di jalur utara Madinah."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Masjid aktif; bila jemaah sedang shalat, tunggu di luar dan jangan berkeliling.",
      "Gunakan kesempatan ini untuk wudu dan mengisi air sebelum jalur Uhud yang kering.",
      "Jangan meninggalkan sampah di serambi atau halaman masjid.",
      "Parkir kendaraan di titik yang tidak menutup akses jemaah."
    ]
  },
  {
    "id": "uhud-rumat-shuhada",
    "index": "20",
    "zoneId": "zone-3",
    "category": "sirah_battle",
    "nameId": "Jabal Uhud, Jabal Rumat & Syuhada Uhud",
    "arabic": "جبل أحد، جبل الرماة، ومقبرة الشهداء",
    "transliteration": "Jabal Uḥud, Jabal al-Rumāt & Shuhadā' Uḥud",
    "era": "Masa Kenabian (3 H / 625 M)",
    "lat": 24.5021,
    "lng": 39.6123,
    "distanceFromHaram": "~4,5 km utara Masjid Nabawi",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "open",
    "accessBadge": "Terbuka 24 Jam",
    "hours": "Medan terbuka 24 jam; makam syuhada berada di balik pagar dan hanya dapat dilihat dari luar.",
    "bestTime": "Bakda Subuh (06.00–07.30) sebelum panas dan bus wisata tiba.",
    "summary": "Gunung yang dicintai Nabi ﷺ dan medan Perang Uhud, tempat sekitar tujuh puluh syuhada termasuk Hamzah RA dimakamkan.",
    "history": "Jabal Uhud membentang sekitar 4,5 kilometer di utara Masjid Nabawi dan menjadi latar Pertempuran Uhud pada Syawal 3 H / 625 M. Di hadapannya berdiri Jabal al-Rumat (Bukit Pemanah), tempat Rasulullah ﷺ menempatkan lima puluh pemanah di bawah pimpinan Abdullah ibn Jubair RA untuk menjaga celah belakang pasukan muslimin. Ketika sebagian pemanah turun dari bukit, pasukan berkuda musyrikin memutar dari sisi belakang sehingga membalikkan jalannya pertempuran. Sekitar tujuh puluh sahabat gugur syahid dan dimakamkan di Maqbarah Syuhada Uhud, termasuk Hamzah ibn Abd al-Muttalib RA dan Mush'ab ibn Umair RA.\n\nRasulullah ﷺ bersabda dalam Sahih al-Bukhari dan Sahih Muslim bahwa Uhud adalah gunung yang mencintai kita dan kita mencintainya. Ziarah ke Makam Syuhada Uhud termasuk ziyarah kubur syar'iyyah khusus bagi laki-laki untuk mengingat akhirat serta mengucapkan salam dan mendoakan para syuhada. Adapun menyusuri Jabal al-Rumat atau naik ke Puncak Jabal Uhud hukumnya mubah sebagai pelajaran sejarah (Sirah) dan tadabbur alam, bukan ritual ibadah khusus.",
    "hadithEvidence": [
      {
        "source": "Sahih al-Bukhari & Sahih Muslim",
        "note": "Sabda Nabi ﷺ: 'Uhud adalah gunung yang mencintai kita dan kita mencintainya', serta riwayat penempatan pemanah di Jabal al-Rumat dan syahidnya Hamzah serta Mush'ab bin Umair RA."
      },
      {
        "source": "Sunan al-Tirmidhi, Sunan Ibn Majah & Musnad Ahmad",
        "note": "Hadis larangan ziarah kubur bagi wanita — ziarah kubur Syuhada Uhud disyariatkan khusus bagi laki-laki."
      }
    ],
    "sirahSources": [
      {
        "source": "Sirah Ibn Hisham",
        "note": "Kronologi lengkap jalannya Pertempuran Uhud."
      }
    ],
    "adabNotes": [
      "Ziarah ke Makam Syuhada Uhud adalah ziyarah kubur syar'iyyah khusus laki-laki untuk mengingat akhirat dan mengucapkan salam/doa bagi para syuhada.",
      "Hukum bagi wanita: wanita tidak disyariatkan berziarah kubur (termasuk sengaja mendatangi pagar makam Syuhada Uhud untuk ziarah); mereka cukup mendoakan kaum muslimin dari mana saja tanpa niat ziarah kubur.",
      "Dilarang keras mengusap pagar, mengambil tanah atau batu Uhud untuk tabarruk, menghadap kubur ketika berdoa kepada Allah (hadap kiblat saat berdoa), atau berdoa meminta kepada para syuhada (syirik akbar).",
      "Datang segera bakda Subuh (06.00–07.30) sebelum panas dan rombongan bus tiba; gunakan sepatu antiselip bila menaiki Jabal al-Rumat."
    ],
    "summitGuide": {
      "title": "Puncak Jabal Uhud (Matal Uhud / Summit Overlook)",
      "arabic": "مطل جبل أحد — قمة جبل أحد",
      "subtitle": "Panduan praktis naik ke puncak Gunung Uhud untuk menikmati panorama 360° Kota Madinah, hamparan medan Uhud dari ketinggian, dan cahaya Masjid Nabawi di kejauhan.",
      "options": [
        {
          "badge": "Opsi 1 · Paling Nyaman & Direkomendasikan",
          "title": "Kendaraan 4×4 Resmi / Shuttle Puncak",
          "cost": "~50 SAR (dewasa) · ~25 SAR (anak <10 thn)",
          "duration": "±15 menit naik",
          "details": [
            "Titik berangkat: Kaki Gunung Uhud (±10 menit jalan kaki dari area Makam Syuhada Uhud, atau turun langsung via Uber/Careem di titik akses Mount Uhud Experience / Matal Uhud).",
            "Tiket: ~50 SAR/dewasa (aplikasi resmi Jabal Uhud / loket), anak <10 tahun ~25 SAR, penyandang disabilitas + 1 pendamping diskon 50% (~25 SAR), balita gratis. Shuttle 4×4 lokal berbagi di kaki gunung juga kadang tersedia mulai ~35–50 SAR (kartu/tunai; harga dapat berubah).",
            "Kendaraan: Armada 4×4 (seperti GMC Yukon 6-seater) melintasi jalan gunung beraspal yang berkelok dan beroperasi pulang-pergi berkala sehingga pengunjung bisa turun kapan saja.",
            "Catatan akses: Kursi roda/stroller lipat bisa masuk bagasi 4×4, namun jalan menanjak tidak disarankan bagi ibu hamil atau pengidap gangguan jantung/punggung berat. Dilarang membawa makanan luar ke kendaraan berbagi; bawa air minum dan pakai sepatu tertutup."
          ]
        },
        {
          "badge": "Opsi 2 · Mandiri (Gratis)",
          "title": "Mendaki Jalan Kaki (Hiking Mandiri)",
          "cost": "Gratis (0 SAR)",
          "duration": "±1–1,5 jam ke puncak atas",
          "details": [
            "Melalui jalur setapak berbatu alami (±20–40 menit ke titik pandang rendah; ±1–1,5 jam ke area puncak atas).",
            "Tidak ada jalur resmi bertanda serta tidak ada naungan ataupun sumber air di sepanjang lereng.",
            "Hanya disarankan pada musim dingin (Nov–Feb), bakda Subuh atau menjelang Maghrib, wajib sepatu antiselip dan bekal air cukup."
          ]
        }
      ],
      "experience": [
        "Panorama 360° Kota Madinah: menyaksikan lanskap medan Perang Uhud dari ketinggian serta cahaya Masjid Nabawi yang tampak jelas di kejauhan — paling memukau saat menjelang Maghrib (golden hour) hingga malam hari.",
        "Fasilitas di puncak: dek pandang (panoramic overlook), kafe puncak (kopi, minuman hangat, dan camilan), serta mushalla / area shalat.",
        "Waktu terbaik & persiapan: tiba 30–45 menit sebelum Maghrib untuk menikmati senja, mendengar gema adzan dari lembah Madinah, lalu suasana lampu kota malam. Bawa jaket tipis terutama di musim dingin karena angin puncak jauh lebih dingin."
      ],
      "adabManhaj": [
        "Naik ke puncak Jabal Uhud hukumnya mubah sebagai wisata alam dan tadabbur sejarah/ciptaan Allah, BUKAN ibadah ritual.",
        "Dilarang mencari berkah (tabarruk) dari batu, tanah, atau gua di puncak gunung, serta dilarang mengkhususkan doa atau shalat tertentu dengan keyakinan keutamaan puncak.",
        "Tetap jaga adab berpakaian syar'i, ketenangan, dan kebersihan lingkungan gunung."
      ]
    }
  },
  {
    "id": "masjid-al-fash",
    "index": "21",
    "zoneId": "zone-3",
    "category": "mosque",
    "nameId": "Masjid Al-Fas'h",
    "arabic": "مسجد الفسح",
    "transliteration": "Masjid al-Fasḥ",
    "era": "Masa Kenabian (3 H / 625 M); restorasi 2020-an",
    "lat": 24.51003,
    "lng": 39.61286,
    "distanceFromHaram": "~850 m utara Jabal al-Rumat, kaki Gunung Uhud",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "open",
    "accessBadge": "Baru Direstorasi / Terbuka",
    "hours": "Area terbuka setelah restorasi; kanopi dan plasa refleksi dapat dinikmati pada siang hari.",
    "bestTime": "Pagi sebelum pukul 09.30, saat lereng Uhud masih teduh.",
    "summary": "Tempat Nabi ﷺ yang terluka berlindung setelah Uhud dan shalat Dzuhur dalam keadaan duduk bersama para sahabat.",
    "history": "Masjid Al-Fas'h berada di kaki Gunung Uhud, sekitar 850 meter di utara Jabal al-Rumat, dekat celah Shi'b al-Jirar di bawah Gua Uhud. Tempat ini menandai akhir pertempuran dari sisi pasukan muslim: setelah keadaan berbalik dan banyak sahabat gugur, Rasulullah ﷺ yang terluka bersama para sahabat yang tersisa berlindung di celah bukit ini. Di sini beliau shalat Dzuhur, dan menurut riwayat juga Ashar, dalam keadaan duduk karena luka dan keletihan, diikuti para sahabat di belakangnya.\n\nSirah Ibn Hisham dan catatan sejarah Madinah dalam Wafa' al-Wafa mencatat peristiwa berlindungnya beliau di celah bukit Uhud serta pembangunan awal masjid oleh Umar bin Abdul Aziz. Bangunan aslinya sangat kecil, sekitar enam kali empat meter dengan dinding basalt dan kanopi kayu, dan itulah yang dipertahankan pada restorasi mutakhir oleh Saudi Heritage Commission bersama plasa refleksi beratap. Karena bus wisata hampir tidak pernah menyusuri jalan kecil sampai ke tebing, tempat ini sering sepi dan menjadi titik paling kontemplatif dalam seluruh rute Uhud. Tidak ada keutamaan ibadah khusus yang disebut dalam hadis sahih, sehingga nilainya murni sejarah dan ketenangan.",
    "hadithEvidence": [],
    "sirahSources": [
      {
        "source": "Sirah Ibn Hisham",
        "note": "Riwayat Nabi ﷺ berlindung di celah bukit Uhud setelah pertempuran berbalik."
      },
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Pembangunan awal masjid oleh Umar bin Abdul Aziz di lokasi tersebut."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Jangan memanjat dinding masjid atau bebatuan tebing di sekitarnya.",
      "Bawa air minum dan topi bila datang menjelang siang; tidak ada peneduh panjang di jalur.",
      "Bila masjid terbuka, shalat dua rakaat cukup; hindari ritual yang tidak ada dasarnya.",
      "Jaga kebersihan plasa refleksi dan jangan menambah tulisan pada dinding batu."
    ]
  },
  {
    "id": "masjid-al-qiblatain",
    "index": "22",
    "zoneId": "zone-4",
    "category": "mosque",
    "nameId": "Masjid Al-Qiblatain",
    "arabic": "مسجد القبلتين",
    "transliteration": "Masjid al-Qiblatayn",
    "era": "Masa Kenabian (2 H / 624 M)",
    "lat": 24.4841,
    "lng": 39.5789,
    "distanceFromHaram": "~4,5 km barat laut Masjid Nabawi",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "open",
    "accessBadge": "Buka 24 Jam",
    "hours": "Terbuka 24 jam dengan area shalat terpisah untuk laki-laki dan perempuan.",
    "bestTime": "Pagi (07.30–10.00) saat cahaya menyinari dua kubah dan dua menara.",
    "summary": "Masjid Bani Salamah yang menjadi saksi perpindahan kiblat dari Baitul Maqdis ke Ka'bah pada tahun 2 H.",
    "history": "Masjid Al-Qiblatain berdiri di kawasan Bani Salamah, sekitar 4,5 kilometer di barat laut Masjid Nabawi. Tempat ini menjadi saksi peristiwa besar pada Sya'ban 2 H: turunnya perintah untuk memindahkan kiblat dari Baitul Maqdis di Yerusalem ke Ka'bah di Makkah. Al-Bara' ibn Azib RA menuturkan bahwa kaum muslimin telah menghadap Baitul Maqdis selama enam belas atau tujuh belas bulan, lalu datang perintah perubahan itu. Dalam satu riwayat, jamaah yang sedang shalat langsung berputar arah menghadap kiblat baru ketika kabar itu sampai di tengah shalat.\n\nPeristiwa ini terekam dalam Sahih al-Bukhari dan Sahih Muslim, dan menjadi salah satu momen yang menegaskan kemandirian identitas umat. Al-Samhudi dan Ibn Shabbah mengidentifikasi masjid Bani Salamah sebagai lokasi peristiwa tersebut, yang sejak itu dikenal sebagai masjid dua kiblat. Bangunan yang berdiri sekarang adalah struktur modern dengan dua kubah dan dua menara, di atas teras yang ditinggikan menghadap lembah barat. Meski bentuknya baru, posisi tanahnya dipertahankan. Tidak ada ibadah khusus selain shalat tahiyatul masjid dan shalat fardhu, dan kunjungan paling masuk akal adalah menggabungkannya dengan Sumur Utsman yang berjarak sekitar satu koma dua kilometer.",
    "hadithEvidence": [
      {
        "source": "Sahih al-Bukhari",
        "note": "Riwayat Al-Bara' bin Azib RA tentang perintah perubahan kiblat setelah enam belas atau tujuh belas bulan menghadap Baitul Maqdis."
      },
      {
        "source": "Sahih Muslim",
        "note": "Riwayat jamaah yang langsung berputar arah kiblat saat shalat berlangsung."
      }
    ],
    "sirahSources": [
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Identifikasi Masjid Bani Salamah sebagai lokasi Masjid Al-Qiblatain."
      },
      {
        "source": "Tarikh al-Madinah (Ibn Shabbah)",
        "note": "Catatan masjid Bani Salamah dan perubahan arah kiblat."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Masjid aktif 24 jam; gunakan area shalat sesuai pembagian laki-laki dan perempuan.",
      "Tidak ada amalan khusus selain shalat tahiyatul masjid dan shalat fardhu.",
      "Bila datang berombongan, hindari berfoto di tengah jalur masuk jemaah.",
      "Perhatikan etika berpakaian karena masjid ini sering dikunjungi rombongan luar negeri."
    ]
  },
  {
    "id": "bir-uthman",
    "index": "23",
    "zoneId": "zone-4",
    "category": "well_oasis",
    "nameId": "Sumur Utsman (Bir Rumah)",
    "arabic": "بئر عثمان / بئر رومة",
    "transliteration": "Bi'r 'Uthmān / Bi'r Rūmah",
    "era": "Masa Kenabian & Khulafaur Rasyidin (2–3 H / 623–624 M)",
    "lat": 24.4933,
    "lng": 39.5851,
    "distanceFromHaram": "~1,2 km timur laut Masjid Al-Qiblatain, Wadi Al-Aqiq",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "restricted_exterior",
    "accessBadge": "Kebun Wakaf / Cek Gerbang",
    "hours": "Berada di dalam kebun kurma wakaf aktif; gerbang tidak selalu terbuka dan jam bukanya tidak tetap.",
    "bestTime": "Saat melintas antara Qiblatain dan Wadi Al-Aqiq pada pagi hari.",
    "summary": "Sumur yang dibeli Utsman ibn Affan RA lalu diwakafkan untuk semua orang, salah satu wakaf air tertua yang masih berjalan.",
    "history": "Sumur Utsman, atau Bir Rumah, terletak di dekat Wadi Al-Aqiq sekitar 1,2 kilometer dari Masjid Al-Qiblatain. Pada masa awal Madinah, air tawar adalah barang mahal dan sumur ini dimiliki seseorang yang menjual airnya. Rasulullah ﷺ bersabda bahwa siapa yang membelinya lalu menjadikan timbanya bersama timba kaum muslimin akan mendapat kebaikan di surga. Utsman ibn Affan RA membeli sumur itu dengan harga besar, lalu mewakafkannya agar semua orang dapat mengambil air tanpa bayar.\n\nRiwayat seruan tersebut tercatat dalam Sahih al-Bukhari dan Sunan al-Tirmidhi. Yang membuat tempat ini luar biasa adalah kesinambungannya: wakaf ini berjalan lebih dari seribu empat ratus tahun, dan kebun kurma di sekitarnya masih menghasilkan buah yang manfaatnya disalurkan untuk kepentingan umum. Al-Samhudi dan Ibn Shabbah mencatat pengelolaan wakaf Sumur Utsman lintas dinasti hingga era modern. Karena berada di dalam kebun aktif, gerbang tidak selalu dibuka untuk pengunjung. Melihat pagar kebun dan papan sejarahnya dari luar sudah cukup untuk memahami skala amal yang dimulai dari segenggam air.",
    "hadithEvidence": [
      {
        "source": "Sahih al-Bukhari",
        "note": "Riwayat secara mu'allaq tentang seruan Rasulullah ﷺ mengenai pembelian Sumur Rumah untuk kaum muslimin."
      },
      {
        "source": "Sunan al-Tirmidhi",
        "note": "Seruan Rasulullah ﷺ bahwa siapa yang membeli Sumur Rumah lalu menjadikan timbanya bersama timba kaum muslimin, baginya kebaikan di surga."
      }
    ],
    "sirahSources": [
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Riwayat pengelolaan wakaf Sumur Utsman lintas dinasti hingga era modern."
      },
      {
        "source": "Tarikh al-Madinah (Ibn Shabbah)",
        "note": "Catatan letak Bir Rumah di kawasan Al-Aqiq dan para pemiliknya."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Anti-tabarruk: tidak ada keyakinan berkah khusus pada air sumur, tanah, atau pohon kurma di situs ini — air yang memiliki keutamaan syar'i hanyalah air Zamzam. Kunjungan murni wisata sejarah dan edukasi.",
      "Gerbang kebun tidak selalu terbuka; cukup amati dari luar dan jangan memaksa masuk.",
      "Jangan mengambil air, buah, atau hasil kebun karena statusnya wakaf yang dikelola.",
      "Bila gerbang terbuka, ikuti petunjuk pengelola dan tetap di jalur yang disediakan.",
      "Sambungkan kunjungan dengan Masjid Al-Qiblatain agar perjalanan efisien."
    ]
  },
  {
    "id": "mujamma-malik-fahd",
    "index": "24",
    "zoneId": "zone-4",
    "category": "ottoman_museum",
    "nameId": "Kompleks Percetakan Al-Qur'an Raja Fahd",
    "arabic": "مجمع الملك فهد لطباعة المصحف الشريف",
    "transliteration": "Mujamma' al-Malik Fahd li-Ṭibā'at al-Muṣḥaf",
    "era": "Arab Saudi Modern (1405 H / 1984 M)",
    "lat": 24.5164,
    "lng": 39.5414,
    "distanceFromHaram": "~10 km barat laut Masjid Nabawi, Jalan Tabuk",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "booking_check",
    "accessBadge": "Gratis / Wajib Cek Sesi",
    "hours": "Sesi kunjungan umumnya Ahad–Kamis pagi ~07.00–12.00 dan sore ~14.00–19.00; Jumat–Sabtu sering tutup atau terbatas dan jadwalnya berubah mengikuti musim.",
    "bestTime": "Ahad–Kamis pagi, setelah memastikan jadwal sesi pada hari kunjungan.",
    "summary": "Kompleks percetakan Mushaf terbesar di dunia yang memproduksi jutaan mushaf dan terjemahan dalam lebih dari tujuh puluh bahasa.",
    "history": "Kompleks Percetakan Al-Qur'an Raja Fahd diresmikan pada 1984 M atau 1405 H di Jalan Tabuk, sekitar sepuluh kilometer dari Masjid Nabawi. Lembaga ini didirikan untuk memastikan standar penulisan mushaf yang seragam dan terkoreksi secara ilmiah, dengan proses yang melibatkan kaligrafer, tim pemeriksa, dan dewan pengawas syariah. Kaligrafer asal Mesir, Utsman Thaha, berperan besar dalam menetapkan bentuk tulisan Mushaf Madinah yang kini menjadi rujukan standar dunia. Setiap halaman melewati beberapa tahap koreksi sebelum dinyatakan layak cetak.\n\nProduksinya mencapai jutaan eksemplar per tahun, termasuk terjemahan makna Al-Qur'an dalam lebih dari tujuh puluh bahasa. Pengunjung dapat menyaksikan lantai cetak dan penjilidan otomatis dari galeri kaca yang ditinggikan, lalu biasanya menerima satu mushaf sebagai hadiah di pintu keluar. Dokumentasi resmi kompleks mencatat sejarah pendiriannya dan peran lembaga dalam standardisasi mushaf. Karena jadwal kunjungan berubah mengikuti musim dan hari libur, serta kebijakan pendaftaran daring berganti berkala, konfirmasi sebelum berangkat adalah langkah wajib, termasuk bila hendak memakai Bus Madinah rute 404.",
    "hadithEvidence": [],
    "sirahSources": [
      {
        "source": "Dokumentasi Resmi Mujamma' al-Malik Fahd (qurancomplex.gov.sa)",
        "note": "Sejarah pendirian 1405 H dan peran kaligrafer Utsman Thaha dalam penulisan Mushaf Madinah standar dunia."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Konfirmasi jadwal sesi terlebih dahulu; jangan berangkat tanpa memastikan kompleks menerima pengunjung hari itu.",
      "Berpakaian sopan dan tertutup; ini lembaga resmi, bukan objek wisata biasa.",
      "Patuhi aturan fotografi di dalam galeri lantai produksi.",
      "Jangan menyentuh mesin, tumpukan mushaf, atau bahan cetak yang sedang diproses."
    ]
  },
  {
    "id": "urwah-palace-aqiq",
    "index": "25",
    "zoneId": "zone-4",
    "category": "sirah_battle",
    "nameId": "Istana Urwah bin Al-Zubair & Wadi Al-Aqiq",
    "arabic": "قصر عروة بن الزبير ووادي العقيق",
    "transliteration": "Qaṣr 'Urwah ibn al-Zubayr & Wādī al-'Aqīq",
    "era": "Awal Islam / Tabi'in (abad 1 H)",
    "lat": 24.4504,
    "lng": 39.5817,
    "distanceFromHaram": "~3,5 km barat daya Masjid Nabawi, tepi Wadi Al-Aqiq",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "open",
    "accessBadge": "Restorasi Terbuka ~10.00–18.00",
    "hours": "Umumnya ~10.00–18.00; jam dapat berubah pada musim panas atau Ramadhan.",
    "bestTime": "Sore (16.00–17.30) saat dinding basalt memantulkan cahaya hangat dan udara mulai teduh.",
    "summary": "Reruntuhan istana Urwah ibn al-Zubayr di tepi Wadi Al-Aqiq, lembah yang diberkahi tempat Nabi ﷺ diperintahkan shalat.",
    "history": "Istana Urwah bin Al-Zubair berdiri sekitar 3,5 kilometer barat daya Masjid Nabawi di tepi Wadi Al-Aqiq. Urwah bin Al-Zubair (abad 1 H) adalah ulama tabi'in terkemuka, keponakan Aisyah RA, dan salah satu dari tujuh fuqaha Madinah yang banyak meriwayatkan hadis dan Sirah. Ekskavasi oleh Saudi Heritage Commission menemukan struktur batu basalt, ruang-ruang berpelataran, sumur, dan saluran pertanian abad pertama Islam.\n\nDalam Sahih al-Bukhari disebutkan bahwa utusan dari Rabb-nya mendatangi Rasulullah ﷺ di Wadi Al-Aqiq dan bersabda, 'Shalatlah di lembah yang diberkahi ini.' Para ulama menjelaskan bahwa perintah tersebut terkait konteks perjalanan/miqat Nabi ﷺ dan tidak mensyariatkan safar atau kunjungan khusus ke Wadi Al-Aqiq demi shalat sebagai ritual ibadah. Kunjungan ke istana dan lembah ini murni mubah sebagai wisata sejarah dan arkeologi.",
    "hadithEvidence": [
      {
        "source": "Sahih al-Bukhari",
        "note": "Rasulullah ﷺ bersabda bahwa utusan dari Tuhannya datang kepada beliau di Wadi Al-Aqiq dan menyuruh beliau shalat di lembah yang diberkahi."
      }
    ],
    "sirahSources": [
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Catatan permukiman sahabat dan tabi'in di lembah Al-Aqiq."
      },
      {
        "source": "Dokumentasi Arkeologi Saudi Heritage Commission",
        "note": "Penggalian istana Urwah bin Al-Zubair abad 1 H dan sumurnya yang terkenal berair manis."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Hadis shalat di Wadi Al-Aqiq dalam Sahih al-Bukhari terkait konteks perjalanan/miqat Nabi ﷺ dan tidak mensyariatkan safar khusus ke lembah ini untuk beribadah.",
      "Jangan memanjat dinding batu atau masuk ke area galian yang ditutup; gunakan alas kaki tertutup.",
      "Periksa jam buka setempat karena jadwal dapat berubah pada musim panas dan Ramadhan."
    ]
  },
  {
    "id": "cave-of-bani-haram",
    "index": "26",
    "zoneId": "zone-4",
    "category": "sirah_battle",
    "nameId": "Gua Bani Haram (Ghar Bani Haram)",
    "arabic": "كهف بني حرام",
    "transliteration": "Kahf / Ghār Banī Ḥarām",
    "era": "Masa Kenabian (5 H / 627 M)",
    "lat": 24.4731,
    "lng": 39.5973,
    "distanceFromHaram": "~1,6 km barat laut Nabawi, lereng barat Jabal Sala'",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "open",
    "accessBadge": "Terbuka 24 Jam / Lereng Bukit",
    "hours": "Situs alam terbuka 24 jam tanpa tiket; paling aman dikunjungi saat terang.",
    "bestTime": "Pagi (07.00–09.30) atau sore (16.00–17.30) sebelum gelap.",
    "summary": "Naungan batu di lereng Jabal Sala' dekat pos komando Nabi ﷺ saat penggalian parit Khandaq dan rumah Jabir ibn Abdillah RA.",
    "history": "Gua Bani Haram adalah naungan batu basalt alami di lereng barat Jabal Sala', sekitar 1,6 kilometer barat laut Masjid Nabawi, berdekatan dengan kawasan Masjid Tujuh dan jalur parit Khandaq. Letaknya yang menghadap ke arah utara kota menjadikannya penanda alami bagi pasukan muslim saat menggali parit pertahanan pada tahun 5 H. Sebagian keterangan Sirah menempatkan pos komando Rasulullah ﷺ tidak jauh dari sini selama pengepungan berlangsung.\n\nDi sekitar gua ini juga berdiri rumah Jabir ibn Abdillah RA, tempat peristiwa yang sangat dikenal: ketika pasukan kelelahan dan lapar, Jabir menyembelih seekor kambing muda dan istrinya memasak roti gandum, lalu Rasulullah ﷺ memerintahkan agar seluruh pasukan diundang. Makanan sedikit itu cukup untuk ratusan sahabat dengan sisa yang masih dibawa pulang. Kisah ini tercatat dalam Sahih al-Bukhari dan Sahih Muslim. Al-Samhudi dan Ibn Shabbah menyebut Gua Bani Haram di lereng barat Jabal Sala' dekat Masjid Bani Haram. Karena tidak berpagar, situs ini menuntut kehati-hatian tersendiri, tetapi juga memberi pengalaman menyentuh langsung struktur alam yang menjadi bagian dari peristiwa Khandaq.",
    "hadithEvidence": [
      {
        "source": "Sahih al-Bukhari",
        "note": "Kisah mukjizat makanan di rumah Jabir bin Abdillah RA pada saat penggalian parit Khandaq yang mengenyangkan ratusan sahabat."
      },
      {
        "source": "Sahih Muslim",
        "note": "Riwayat serupa tentang makanan sedikit yang mencukupi seluruh pasukan penggali parit."
      }
    ],
    "sirahSources": [
      {
        "source": "Wafa' al-Wafa (Al-Samhudi)",
        "note": "Keterangan Gua Bani Haram di lereng barat Jabal Sala' dekat Masjid Bani Haram."
      },
      {
        "source": "Tarikh al-Madinah (Ibn Shabbah)",
        "note": "Catatan kawasan Khandaq dan permukiman Bani Haram."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Tidak disyariatkan berdoa khusus, shalat, atau tabarruk di gua maupun bebatuan ini — mengkhususkan gua atau batu untuk berdoa termasuk bid'ah.",
      "Gunakan sepatu antiselip untuk menaiki tangga batu lereng bukit dan datanglah pada siang hari yang terang.",
      "Jangan membuat api, mencoret dinding batu, atau meninggalkan sampah."
    ]
  },
  {
    "id": "dar-al-madinah-museum",
    "index": "27",
    "zoneId": "zone-5",
    "category": "ottoman_museum",
    "nameId": "Museum Dar Al-Madinah",
    "arabic": "متحف دار المدينة",
    "transliteration": "Matḥaf Dār al-Madīnah",
    "era": "Museum modern; koleksi dari 1 H hingga era Utsmaniyah",
    "lat": 24.47712,
    "lng": 39.68779,
    "distanceFromHaram": "~8 km timur Nabawi, Knowledge Economic City",
    "walkingFromHaram": false,
    "costType": "paid",
    "costLabel": "25 SAR",
    "costSar": 25,
    "accessStatus": "open",
    "accessBadge": "Sabtu–Kamis 11.00–18.00",
    "hours": "Sabtu–Kamis 11.00–18.00; tutup Jumat. Jam dapat berubah saat Ramadhan dan hari libur.",
    "bestTime": "Siang (11.30–14.30) saat cuaca di luar terlalu terik.",
    "summary": "Museum terbaik untuk memahami evolusi tata ruang dan arsitektur Madinah Nabawiyah melalui model skala dan manuskrip.",
    "history": "Museum Dar Al-Madinah berada di Knowledge Economic City, sekitar delapan kilometer timur Masjid Nabawi. Museum ini didirikan oleh Dr. Abdulaziz Kaaki, seorang pengkaji sejarah perkotaan Madinah, dan dikenal sebagai rujukan paling teliti untuk memahami evolusi tata ruang kota Nabi ﷺ. Koleksinya mencakup model skala rumah dan masjid Nabi ﷺ dari tahun 1 H, lalu perkembangannya pada masa Umayyah, Abbasiyah, Mamluk, Utsmaniyah, hingga perluasan modern. Model-model itu memperlihatkan hal yang sulit dibayangkan dari foto: seberapa kecil masjid awal dibanding bangunan hari ini.\n\nSelain maket, museum menyimpan manuskrip langka, artefak arsitektur Hijaz, dan peta kawasan permukiman lama. Kajian yang mendasari koleksinya merujuk pada kitab-kitab klasik seperti Wafa' al-Wafa dan Tarikh al-Madinah, dipadukan dengan penelitian lapangan. Karena memberi konteks menyeluruh, museum ini paling baik dikunjungi sebelum menjelajahi situs-situs lain, atau pada siang hari ketika panas membuat rute luar ruang tidak nyaman. Tiket masuk 25 SAR untuk dewasa, 15 SAR untuk usia 6–14 tahun, dan gratis untuk anak di bawah enam tahun.",
    "hadithEvidence": [],
    "sirahSources": [
      {
        "source": "Kajian Sejarah Perkotaan Madinah (Dr. Abdulaziz Kaaki & Koleksi Dar Al-Madinah)",
        "note": "Rekonstruksi spasial rumah para sahabat, pasar Madinah, dan evolusi Masjid Nabawi."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Tiket dewasa 25 SAR; simpan tiket dan ikuti alur pameran yang ditandai.",
      "Jangan menyentuh maket, manuskrip, atau artefak yang dipamerkan.",
      "Museum tutup pada hari Jumat; konfirmasi ulang saat Ramadhan dan hari libur.",
      "Gunakan pakaian sopan dan jaga suara saat di ruang manuskrip."
    ]
  },
  {
    "id": "as-safiyyah-museum",
    "index": "28",
    "zoneId": "zone-5",
    "category": "ottoman_museum",
    "nameId": "Museum & Taman As-Safiyyah",
    "arabic": "متحف وحديقة الصافية",
    "transliteration": "Matḥaf wa Ḥadīqat al-Ṣāfiyah",
    "era": "Kompleks budaya modern; narasi sejarah dari masa penciptaan hingga era kenabian",
    "lat": 24.46376,
    "lng": 39.61099,
    "distanceFromHaram": "~400 m selatan Masjid Nabawi, Bani Khidrah",
    "walkingFromHaram": true,
    "costType": "paid",
    "costLabel": "Taman Gratis / Museum 25–30 SAR",
    "costSar": 25,
    "accessStatus": "open",
    "accessBadge": "Buka Pagi – Tengah Malam",
    "hours": "Sabtu–Kamis 07.30–23.30/00.00, Jumat 13.00–00.00; taman luar gratis, museum bawah tanah bertiket.",
    "bestTime": "Sore setelah Ashar untuk taman, atau malam untuk museum bawah tanah yang sejuk.",
    "summary": "Taman Hijaz gratis di atas tanah dan museum multimedia bawah tanah yang menuturkan kisah penciptaan hingga masa kenabian.",
    "history": "Kompleks As-Safiyyah berada sekitar empat ratus meter di selatan Masjid Nabawi, di kawasan Bani Khidrah. Di permukaan, kompleks ini berupa taman Hijaz yang teduh dengan jalur batu, air, dan tempat duduk, terbuka gratis bagi siapa saja yang ingin beristirahat setelah shalat. Di bawahnya terdapat museum multimedia yang menampilkan narasi Qissat al-Khalq, kisah penciptaan, yang mengalir dari gambaran kosmos, kisah para nabi, hingga masuknya cahaya kenabian di Madinah.\n\nPerjalanan audiovisual di museum berlangsung sekitar tiga puluh lima sampai empat puluh lima menit dengan dukungan beberapa bahasa, menggunakan proyeksi, tata suara, dan diorama untuk menyampaikan kronologi. Dokumentasi kompleks budaya ini menjelaskan bahwa pendekatannya adalah pameran imersif modern, bukan koleksi artefak kuno, sehingga pengunjung perlu memahami bahwa nilai tempat ini terletak pada cara penyampaian, bukan pada benda aslinya. Tiket museum 25 SAR dan dapat mencapai sekitar 30 SAR di beberapa kanal pembelian, sementara tamannya tetap gratis. Lokasinya hanya lima menit berjalan kaki dari sisi selatan Nabawi, menjadikannya pilihan logis untuk mengisi waktu antara Ashar dan Isya.",
    "hadithEvidence": [],
    "sirahSources": [
      {
        "source": "Dokumentasi As-Safiyyah Cultural Complex",
        "note": "Narasi kronologis penciptaan dan sejarah para nabi dalam format pameran imersif modern."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Taman gratis; tiket hanya diperlukan untuk museum bawah tanah.",
      "Di dalam museum, ikuti alur dan jangan memotret pada area yang ditandai larangan.",
      "Bawa jaket tipis karena ruang bawah tanah ber-AC dingin.",
      "Datang di luar jam Ramadhan malam bila ingin suasana lebih tenang; Jumat baru buka pukul 13.00."
    ]
  },
  {
    "id": "half-million-haram",
    "index": "29",
    "zoneId": "zone-1",
    "category": "cafe_culinary",
    "nameId": "Half Million MADINAH Haram",
    "arabic": "هاف مليون — الحرم",
    "transliteration": "Half Million al-Ḥaram",
    "era": "Kuliner Modern Madinah",
    "lat": 24.4674312,
    "lng": 39.6055692,
    "distanceFromHaram": "~550 m barat Masjid Nabawi (Al Salam)",
    "walkingFromHaram": true,
    "costType": "paid",
    "costLabel": "Kafe (~15–25 SAR)",
    "costSar": 20,
    "accessStatus": "open",
    "accessBadge": "Buka 24 Jam · Jalan Kaki",
    "hours": "Buka 24 jam setiap hari; alamat: Al salam, Madinah 42311.",
    "bestTime": "Bakda Subuh untuk kopi hangat atau malam hari setelah Isya.",
    "summary": "Kedai kopi spesialti asal Saudi yang buka 24 jam dalam jarak jalan kaki singkat di sisi barat Masjid Nabawi.",
    "history": "Half Million adalah salah satu jaringan kedai kopi spesialti paling populer di Arab Saudi yang dikenal dengan racikan kopi Arab, V60, iced Spanish latte, dan kudapan manis modern. Cabang Al Salam di sekitar kawasan Masjid Nabawi menjadi tempat singgah favorit jemaah mandiri untuk beristirahat sejenak setelah menyusuri situs-situs Zona 1 seperti Saqifah Bani Sa'idah dan Masjid Al-Ghamamah.\n\nKarena beroperasi 24 jam penuh, tempat ini sangat praktis sebagai titik jeda bakda Subuh sebelum suhu Madinah naik, maupun untuk duduk santai meninjau catatan perjalanan setelah shalat Isya tanpa perlu naik taksi.",
    "hadithEvidence": [],
    "sirahSources": [
      {
        "source": "Direktori Kuliner Kawasan Haram Madinah",
        "note": "Lokasi cabang resmi Half Million di distrik Al Salam dalam radius jalan kaki dari pelataran barat Masjid Nabawi."
      }
    ],
    "adabNotes": [
      "Antrean bisa cukup ramai tepat setelah bubaran shalat Isya dan Subuh.",
      "Tersedia pembayaran nontunai (Apple Pay / kartu debit & kredit internasional).",
      "Jaga ketenangan dan kebersihan meja agar jemaah lain juga nyaman beristirahat."
    ],
    "address": "Al salam, Madinah 42311",
    "website": "https://halfm.sa/"
  },
  {
    "id": "furni-chai-karak",
    "index": "30",
    "zoneId": "zone-1",
    "category": "cafe_culinary",
    "nameId": "Furni by chai karak",
    "arabic": "فرني باي شاي كرك",
    "transliteration": "Furnī by Chāy Karak",
    "era": "Kuliner Modern Madinah",
    "lat": 24.4729476,
    "lng": 39.6089039,
    "distanceFromHaram": "~650 m barat laut Masjid Nabawi (Bada'ah)",
    "walkingFromHaram": true,
    "costType": "paid",
    "costLabel": "Kafe (~10–25 SAR)",
    "costSar": 18,
    "accessStatus": "open",
    "accessBadge": "Buka 24 Jam · Jalan Kaki",
    "hours": "Buka 24 jam setiap hari; alamat: Abu Ubaidah ibn al-Jarrah, Bada'ah, Madinah 42311.",
    "bestTime": "Pagi setelah ziarah Zona 1 atau malam hari untuk teh karak hangat.",
    "summary": "Kedai teh karak berempah kapulaga dan roti panggang hangat yang buka 24 jam di koridor jalan kaki barat laut Masjid Nabawi.",
    "history": "Furni by chai karak memadukan tradisi teh karak khas Teluk—teh hitam pekat yang dimasak bersama susu evaporasi dan kapulaga—dengan aneka roti panggang (chapati, pastry, dan sandwich hangat) yang baru keluar dari oven. Lokasinya di Jalan Abu Ubaidah ibn al-Jarrah, kawasan Bada'ah, mudah dijangkau dengan berjalan kaki dari sisi utara-barat Masjid Nabawi.\n\nTempat ini cocok disisipkan sebagai perhentian sarapan ringan selepas Subuh atau camilan malam yang ramah kantong dibandingkan restoran hotel di sekitar pelataran utama.",
    "hadithEvidence": [],
    "sirahSources": [
      {
        "source": "Direktori Kuliner Kawasan Bada'ah Madinah",
        "note": "Cabang Furni by chai karak di Jl. Abu Ubaidah ibn al-Jarrah, dapat dijangkau jalan kaki dari Masjid Nabawi."
      }
    ],
    "adabNotes": [
      "Pesan teh karak dengan tingkat gula sesuai selera (bisa minta less sugar).",
      "Siapkan pecahan SAR kecil atau kartu pembayaran nirsentuh.",
      "Bagus dipadukan dengan rute jalan kaki pagi menuju Saqifah Bani Sa'idah atau Masjid Al-Sajdah."
    ],
    "address": "Abu Ubaidah ibn al-Jarrah, Bada'ah, Madinah 42311",
    "website": "http://www.furni.cafe/"
  },
  {
    "id": "karak-express-taiba",
    "index": "31",
    "zoneId": "zone-1",
    "category": "cafe_culinary",
    "nameId": "KARAK Express | Taiba Center Outlet",
    "arabic": "كرك إكسبريس — مركز طيبة",
    "transliteration": "Karak Express — Markaz Ṭaybah",
    "era": "Kuliner Cepat Saji Madinah",
    "lat": 24.4716685,
    "lng": 39.6104113,
    "distanceFromHaram": "~500 m utara-barat Masjid Nabawi (Taiba Center)",
    "walkingFromHaram": true,
    "costType": "paid",
    "costLabel": "Kafe (~8–18 SAR)",
    "costSar": 12,
    "accessStatus": "open",
    "accessBadge": "06.00–03.00 · Jalan Kaki",
    "hours": "Buka setiap hari pukul 06.00–03.00; alamat: Taiba Center, Mus'ab bin Umair St, Bada'ah, Madinah 42311.",
    "bestTime": "Pagi hari (06.30–09.00) atau larut malam seusai ibadah di Nabawi.",
    "summary": "Gerai cepat saji teh karak dan kudapan ringan di Taiba Center, hanya beberapa menit berjalan kaki dari pelataran utara Masjid Nabawi.",
    "history": "Terletak di dalam kawasan komersial Taiba Center di Jalan Mus'ab bin Umair, KARAK Express menjadi pilihan praktis bagi jemaah yang ingin menikmati segelas teh karak hangat, kopi, atau roti isi cepat tanpa menunggu lama. Letaknya yang sangat dekat dengan sisi utara Masjid Nabawi menjadikannya titik singgah ideal sebelum atau sesudah ziarah jalan kaki.\n\nDengan jam operasional panjang dari pukul 06.00 pagi hingga 03.00 dini hari, gerai ini memudahkan pelancong mandiri mendapatkan minuman hangat hampir di setiap jendela waktu di antara shalat fardhu.",
    "hadithEvidence": [],
    "sirahSources": [
      {
        "source": "Direktori Kawasan Komersial Taiba Center",
        "note": "Gerai KARAK Express di Taiba Center, Jl. Mus'ab bin Umair, distrik Bada'ah."
      }
    ],
    "adabNotes": [
      "Tutup singkat pada jam 03.00–06.00 dini hari; periksa waktu bila berencana datang menjelang Subuh.",
      "Pelayanan cepat bergaya grab-and-go; sangat cocok bila ingin lanjut berjalan kaki.",
      "Buang gelas sekali pakai pada tempat sampah yang tersedia di koridor Taiba Center."
    ],
    "address": "Taiba Center, Mus'ab bin Umair St, Bada'ah, Madinah 42311"
  },
  {
    "id": "bariq-alshamil",
    "index": "32",
    "zoneId": "zone-2",
    "category": "shopping_souvenir",
    "nameId": "Bariq Alshamil Company",
    "arabic": "شركة بريق الشامل",
    "transliteration": "Sharikat Barīq al-Shāmil",
    "era": "Belanja Hemat Madinah",
    "lat": 24.4465617,
    "lng": 39.6164492,
    "distanceFromHaram": "~2,4 km selatan Nabawi (dekat Masjid Al-Jum'ah)",
    "walkingFromHaram": false,
    "costType": "paid",
    "costLabel": "Belanja Oleh-Oleh",
    "costSar": 0,
    "accessStatus": "open",
    "accessBadge": "Sabtu–Kamis 08.00–02.00",
    "hours": "Sabtu–Kamis 08.00–02.00 · Jumat 14.00–02.00; alamat: Al Jumuah, Madinah 42316.",
    "bestTime": "Sore atau malam hari setelah menyusuri Koridor Quba & Masjid Al-Jum'ah.",
    "summary": "Toko grosir dan ritel serba ada yang ramah kantong di koridor Al-Jumuah/Quba untuk belanja oleh-oleh dan kebutuhan harian tanpa harga turis Haram.",
    "history": "Bariq Alshamil Company berlokasi di kawasan Al Jumuah—hanya beberapa langkah dari Masjid Al-Jum'ah pada koridor selatan menuju Quba. Tempat ini dikenal oleh warga lokal dan jemaah mandiri sebagai pusat belanja oleh-oleh, perlengkapan ibadah, parfum, sajadah, serta barang rumah tangga dengan harga tetap yang jauh lebih bersahabat dibandingkan kios-kios di pinggir pelataran utama.\n\nMenempatkannya di akhir rute Zona 2 (seusai mengunjungi Masjid Quba, kebun-kebun Al-Awali, dan Masjid Al-Jum'ah) membuat agenda belanja oleh-oleh menyatu mulus tanpa memakan waktu ibadah di Masjid Nabawi.",
    "hadithEvidence": [],
    "sirahSources": [
      {
        "source": "Direktori Ritel Kawasan Al Jumuah Madinah",
        "note": "Lokasi Bariq Alshamil Company di distrik Al Jumuah, berdekatan dengan Masjid Al-Jum'ah di koridor selatan Quba."
      }
    ],
    "adabNotes": [
      "Pada hari Jumat baru buka pukul 14.00 (seusai shalat Jumat).",
      "Bawa tas lipat sendiri dan perhatikan batas bagasi maskapai saat membeli oleh-oleh.",
      "Pesan Uber/Careem pulang ke hotel setelah belanja agar tidak perlu menjinjing belanjaan jauh-jauh."
    ],
    "address": "Al Jumuah, Madinah 42316"
  },
  {
    "id": "rare-manuscripts-museum",
    "index": "33",
    "zoneId": "zone-1",
    "category": "ottoman_museum",
    "nameId": "Rare Manuscripts Museum (معرض الحرمين الشريفين)",
    "arabic": "معرض الحرمين الشريفين للمخطوطات النادرة",
    "transliteration": "Ma'raḍ al-Ḥaramayn al-Sharīfayn lil-Makhṭūṭāt al-Nādirah",
    "era": "Khazanah Manuskrip Islam & Haramain",
    "lat": 24.4661879,
    "lng": 39.6115856,
    "distanceFromHaram": "~150 m sisi selatan Masjid Nabawi (Al Haram)",
    "walkingFromHaram": true,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "booking_check",
    "accessBadge": "Sabtu–Kamis 08.00–20.30 · Jumat Tutup",
    "hours": "Sabtu–Kamis 08.00–20.30 · Jumat tutup; alamat: Al Haram, Madinah 42311.",
    "bestTime": "Pagi (08.30–11.00) atau siang hari saat di luar panas terik.",
    "summary": "Pameran resmi manuskrip langka Al-Qur'an dan khazanah keilmuan Dua Tanah Suci di pelataran Masjid Nabawi, gratis dan bisa ditempuh jalan kaki.",
    "history": "Berada tepat di kawasan Al Haram dekat Masjid Nabawi dan dikelola di bawah otoritas resmi pengurusan Dua Tanah Suci (wmn.gov.sa), pameran ini menampilkan koleksi manuskrip langka Al-Qur'an dari berbagai abad, naskah tafsir dan hadis klasik, kaligrafi bersejarah, serta dokumentasi pelestarian warisan intelektual Madinah.\n\nBagi pencinta sejarah yang ingin melihat langsung evolusi aksara Arab, iluminasi mushaf kuno, dan tradisi perpustakaan Masjid Nabawi tanpa harus keluar jauh dari kawasan Haram, ruang pameran ber-AC ini adalah salah satu perhentian paling bernilai dan tenang di Zona 1.",
    "hadithEvidence": [],
    "sirahSources": [
      {
        "source": "Otoritas Umum Urusan Dua Masjid Suci (wmn.gov.sa)",
        "note": "Dokumentasi koleksi manuskrip langka dan arsip warisan keilmuan Masjid Nabawi."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Masuk gratis untuk pengunjung perorangan; periksa apakah perlu registrasi singkat di pintu masuk atau portal wmn.gov.sa saat musim ramai.",
      "Tutup pada hari Jumat; rencanakan kunjungan antara Sabtu hingga Kamis.",
      "Matikan lampu kilat (flash) kamera jika fotografi diperbolehkan, dan jangan menyentuh etalase kaca manuskrip."
    ],
    "address": "Al Haram, Madinah 42311",
    "website": "http://wmn.gov.sa/"
  },
  {
    "id": "masjid-al-fath",
    "index": "34",
    "zoneId": "zone-4",
    "category": "mosque",
    "nameId": "Al Fath Mosque (Masjid Al-Fath)",
    "arabic": "مسجد الفتح",
    "transliteration": "Masjid al-Fatḥ",
    "era": "Masa Kenabian — Perang Khandaq (5 H / 627 M)",
    "lat": 24.4778394,
    "lng": 39.5956106,
    "distanceFromHaram": "~1,9 km barat laut Masjid Nabawi (kawasan Khandaq)",
    "walkingFromHaram": false,
    "costType": "free",
    "costLabel": "Gratis",
    "costSar": 0,
    "accessStatus": "open",
    "accessBadge": "Gratis · Buka 24 Jam",
    "hours": "Kawasan bukit & eksterior terbuka 24 jam; alamat: Al Fath, 7191 - حي - 3380, Madinah 42312.",
    "bestTime": "Bakda Subuh (06.00–08.00) atau menjelang Ashar agar teduh saat menaiki anak tangga batu.",
    "summary": "Masjid bersejarah terbesar di gugusan Sab'ah Masajid di lereng Jabal Sala', tempat pos komando dan doa kemenangan Rasulullah ﷺ pada Perang Khandaq (5 H).",
    "history": "Masjid Al-Fath berdiri di atas punggung batu lereng barat Jabal Sala' (Gunung Sila'), menghadap langsung ke lembah tempat kaum muslimin menggali parit pertahanan pada Perang Khandaq (Perang Ahzab, Syawal 5 H / 627 M). Di titik tinggi inilah tenda komando Rasulullah ﷺ dipasang agar dapat memantau pergerakan pasukan koalisi Quraisy dan sekutunya di seberang parit.\n\nDalam riwayat Jabir bin Abdillah RA, Rasulullah ﷺ memanjatkan doa memohon pertolongan Allah di tempat ini selama tiga hari berturut-turut—Senin, Selasa, dan Rabu—hingga kabar gembira kemenangan turun pada hari Rabu di antara Dzuhur dan Ashar, sehingga masjid ini dinamai Al-Fath ('Kemenangan'). Bangunan awalnya dipugar oleh Umar bin Abdul Aziz, lalu dibangun ulang pada era Utsmaniyah dan dipelihara hingga kini sebagai titik utama kawasan Sab'ah Masajid, berjarak hanya ~600 meter di utara Gua Bani Haram.",
    "hadithEvidence": [
      {
        "source": "Musnad Ahmad & Al-Adab al-Mufrad (Al-Bukhari)",
        "note": "Riwayat Jabir bin Abdillah RA tentang Rasulullah ﷺ berdoa di Masjid Al-Fath selama tiga hari (Senin–Rabu) pada Perang Ahzab hingga doa beliau dikabulkan di antara Dzuhur dan Ashar hari Rabu (sanadnya dinilai hasan oleh sebagian ahli hadis)."
      }
    ],
    "sirahSources": [
      {
        "source": "Sirah Ibn Hisham",
        "note": "Kronologi penggalian parit di sisi utara-barat Madinah dan posisi pasukan muslimin di kaki Jabal Sala' pada Perang Khandaq (5 H)."
      },
      {
        "source": "Wafa' al-Wafa (Al-Samhudi) & Tarikh al-Madinah (Ibn Shabbah)",
        "note": "Penetapan letak Masjid Al-Fath sebagai masjid utama di gugusan Sab'ah Masajid serta catatan pemugarannya sejak masa Umar bin Abdul Aziz."
      }
    ],
    "adabNotes": [
      "Wisata sejarah (mubah): tidak ada keutamaan ibadah khusus, tidak ada doa khusus, dan tidak disyariatkan shadd ar-rihal maupun tabarruk (mengalap berkah) di situs ini.",
      "Klarifikasi penting: tidak disyariatkan mengkhususkan ziarah ke Masjid Al-Fath pada hari Rabu antara Dzuhur dan Ashar untuk berdoa — peristiwa doa Nabi ﷺ saat Perang Khandaq terjadi secara situasional dan para Sahabat tidak pernah menjadikannya ibadah rutin.",
      "Gunakan alas kaki antiselip untuk menaiki tangga batu menuju pelataran masjid di lereng Jabal Sala'.",
      "Sangat mudah dipadukan sebagai rute wisata sejarah bersama Gua Bani Haram (~600 m di selatan) dan Masjid Al-Qiblatain di Zona 4."
    ],
    "address": "Al Fath, 7191 - حي - 3380, Madinah 42312"
  }
];

export const SITE_BY_ID: Record<string, Site> = Object.fromEntries(
  SITES.map((s) => [s.id, s])
);

export const ZONE_BY_ID: Record<ZoneId, Zone> = Object.fromEntries(
  ZONES.map((z) => [z.id, z])
) as Record<ZoneId, Zone>;
