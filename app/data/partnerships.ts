import type { SiteLanguage } from "../components/content";

/*
 * Partnerships Renjana has delivered. Partners and `results` come from the
 * "LINK ARTIKEL" sheet; film work named in `summary` matches the reels in
 * StorySections. Published stories are proof of the work, so they sit under the
 * partner. Headlines stay in Indonesian, as published.
 *
 * Optional photos live in /public/partners, pre-sized to 1400px wide.
 */
export type PartnershipResult = {
  title: string;
  url: string;
  source: string;
};

export type Partnership = {
  slug: string;
  name: Record<SiteLanguage, string>;
  scope: Record<SiteLanguage, string>;
  summary: Record<SiteLanguage, string>;
  photo?: { src: string; alt: Record<SiteLanguage, string> };
  results: PartnershipResult[];
};

export const PARTNERSHIPS: Partnership[] = [
  {
    slug: "pln",
    name: { id: "PLN", en: "PLN" },
    scope: {
      id: "TVC, film acara, publikasi",
      en: "TVC, event film, publicity",
    },
    summary: {
      id: "Dari TVC Ramadan Nyalakan Baktimu dan film acara Eventure PLN hingga publikasi perluasan stasiun pengisian kendaraan listrik.",
      en: "From the Nyalakan Baktimu Ramadan spots and the Eventure PLN event film to publicity for the growing electric vehicle charging network.",
    },
    photo: {
      src: "/partners/pln.jpg",
      alt: {
        id: "Petugas PLN mengisi daya mobil listrik di stasiun pengisian",
        en: "PLN technicians charging an electric car at a charging station",
      },
    },
    results: [
      {
        title:
          "Konsumsi Listrik SPKLU Melonjak, PLN Perluas Infrastruktur Pengisian Kendaraan Listrik",
        url: "https://ekonomi.republika.co.id/berita/tjem5d451/konsumsi-listrik-spklu-melonjak-pln-perluas-infrastruktur-pengisian-kendaraan-listrik",
        source: "Republika",
      },
    ],
  },
  {
    slug: "pos-indonesia",
    name: { id: "Pos Indonesia", en: "Pos Indonesia" },
    scope: { id: "TVC, publikasi", en: "TVC, publicity" },
    summary: {
      id: "Spot penyaluran BLTS Kesra dan publikasi tentang kantor pos sebagai tempat warga mengambil uang pensiun.",
      en: "A spot for the BLTS Kesra social aid programme, and publicity on the post office as the place people collect their pensions.",
    },
    photo: {
      src: "/partners/pos-indonesia.jpg",
      alt: {
        id: "Warga menunggu layanan di kantor Pos Indonesia",
        en: "Visitors waiting to be served at a Pos Indonesia office",
      },
    },
    results: [
      {
        title:
          "Jadi Tempat Ambil Uang Pensiun, Pos Indonesia: Ada Suasana Tak Tergantikan",
        url: "https://finance.detik.com/berita-ekonomi-bisnis/d-8000152/jadi-tempat-ambil-uang-pensiun-pos-indonesia-ada-suasana-tak-tergantikan",
        source: "detikFinance",
      },
    ],
  },
  {
    slug: "kementerian-sosial",
    name: { id: "Kementerian Sosial", en: "Ministry of Social Affairs" },
    scope: {
      id: "Dokumenter, film kampanye, publikasi",
      en: "Documentary, campaign film, publicity",
    },
    summary: {
      id: "Dokumenter Operasi Katarak di Jambi, film Hari Ibu 2025, dan publikasi penyaluran BLT Kesra di Lampung.",
      en: "A documentary on cataract surgery in Jambi, a film for Mother's Day 2025, and publicity for BLT Kesra aid in Lampung.",
    },
    photo: {
      src: "/partners/kementerian-sosial.jpg",
      alt: {
        id: "Kunjungan Kementerian Sosial ke kelas Sekolah Rakyat",
        en: "A Ministry of Social Affairs visit to a Sekolah Rakyat classroom",
      },
    },
    results: [
      {
        title: "407.701 Keluarga di Lampung Jadi Penerima BLT Kesra Rp 900 Ribu",
        url: "https://www.liputan6.com/bisnis/read/6243488/407701-keluarga-di-lampung-jadi-penerima-blt-kesra-rp-900-ribu",
        source: "Liputan6",
      },
    ],
  },
  {
    slug: "pertamina-patra-niaga",
    name: { id: "Pertamina Patra Niaga", en: "Pertamina Patra Niaga" },
    scope: { id: "Film testimoni, publikasi", en: "Testimonial film, publicity" },
    summary: {
      id: "Testimoni pelanggan di MT Haryono dan publikasi Serambi MyPertamina selama Natal dan Tahun Baru.",
      en: "Customer testimony filmed at MT Haryono, and publicity for Serambi MyPertamina over Christmas and New Year.",
    },
    results: [
      {
        title:
          "Komut Pertamina Patra Niaga Tinjau Serambi MyPertamina, Pastikan Layanan Energi Andal Selama Nataru",
        url: "https://www.beritasatu.com/ekonomi/2954445/komut-pertamina-patra-niaga-tinjau-serambi-mypertamina-pastikan-layanan-energi-andal-selama-nataru",
        source: "BeritaSatu",
      },
    ],
  },
  {
    slug: "porprov-banten",
    name: { id: "Porprov VII Banten 2026", en: "Porprov VII Banten 2026" },
    scope: { id: "Publikasi acara", en: "Event publicity" },
    summary: {
      id: "Publikasi pekan olahraga provinsi di Tangerang Selatan, dari persiapan tuan rumah dan pembukaan hingga cerita para atlet.",
      en: "Publicity for the provincial games in South Tangerang, from host preparations and the opening to the athletes' own stories.",
    },
    results: [
      {
        title: "Porprov VII Banten 2026 Dimulai, 6.644 Atlet dari 60 Cabor Siap Berlaga",
        url: "https://sports.sindonews.com/read/1772413/51/porprov-vii-banten-2026-dimulai-6644-atlet-dari-60-cabor-siap-berlaga-1794741091",
        source: "SINDOnews",
      },
      {
        title: "Pembukaan Porprov Banten Meriah, Candra Wijaya Nyalakan Kaldron",
        url: "https://news.republika.co.id/berita/tojpqh451/pembukaan-porprov-banten-meriah-candra-wijaya-nyalakan-kaldron",
        source: "Republika",
      },
      {
        title: "Porprov VII Banten Menjaring Talenta Esports Masa Depan",
        url: "https://news.republika.co.id/berita/toobmo451/porprov-vii-banten-menjaring-talenta-esports-masa-depan",
        source: "Republika",
      },
      {
        title: "Porprov VII Banten 2026 Dibuka, 6.644 Atlet Siap Bertanding",
        url: "https://www.beritasatu.com/banten/3041284/porprov-vii-banten-2026-dibuka-6644-atlet-siap-bertanding",
        source: "BeritaSatu",
      },
      {
        title: "Atlet Panjat Tebing Tangsel Borong Dua Emas di Hari Pertama Porprov Banten",
        url: "https://mediaindonesia.com/olahraga/956788/atlet-panjat-tebing-tangsel-borong-dua-emas-di-hari-pertama-porprov-banten",
        source: "Media Indonesia",
      },
      {
        title: "Pekan Olahraga Porprov VII Banten 2026 Jadi Peluang UMKM Perluas Pasar",
        url: "https://www.tvonenews.com/daerah/regional/478993-pekan-olahraga-porprov-vii-banten-2026-jadi-peluang-umkm-perluas-pasar",
        source: "tvOne News",
      },
      {
        title: "Habib dan Fajar Berburu Emas Muaythai di Serpong",
        url: "https://news.republika.co.id/berita/tope0j451/habib-dan-fajar-berburu-emas-muaythai-di-serpong-part2",
        source: "Republika",
      },
      {
        title: "Porprov VII Banten, Hakim Tolak Keberatan KONI Kabupaten Tangerang dan Lebak",
        url: "https://sports.sindonews.com/read/1773979/51/porprov-vii-banten-hakim-tolak-keberatan-koni-kabupaten-tangerang-dan-lebak-1795086669",
        source: "SINDOnews",
      },
      {
        title: "Dominasi Tangsel dan Kisah Inspiratif Atlet Dayung di Porprov VII Banten 2026",
        url: "https://mediaindonesia.com/olahraga/958865/dominasi-tangsel-dan-kisah-inspiratif-atlet-dayung-di-porprov-vii-banten-2026",
        source: "Media Indonesia",
      },
      {
        title: "Tim Putra Tangsel Bangkit, Tim Putri Rebut Emas Softball",
        url: "https://www.suarakarya.id/olahraga/26017935196/tim-putra-tangsel-bangkit-tim-putri-rebut-emas-softball",
        source: "Suara Karya",
      },
      {
        title: "Tangsel Siap Jadi Tuan Rumah Pesta Olahraga se-Banten Pertengahan November",
        url: "https://daerah.sindonews.com/read/1749019/6/tangsel-siap-jadi-tuan-rumah-pesta-olahraga-se-banten-pertengahan-november-1789189750",
        source: "SINDOnews",
      },
    ],
  },
  {
    slug: "kota-tangerang-selatan",
    name: {
      id: "Pemerintah Kota Tangerang Selatan",
      en: "South Tangerang City Government",
    },
    scope: { id: "Publikasi program", en: "Programme publicity" },
    summary: {
      id: "Publikasi SISGITA, sistem integrasi data tanah dan pajak yang direplikasi 58 daerah.",
      en: "Publicity for SISGITA, a land and tax data integration system replicated by 58 regions.",
    },
    results: [
      {
        title:
          "58 Daerah Replikasi SISGITA Tangsel, Benyamin Ungkap Manfaat Integrasi Data Tanah dan Pajak",
        url: "https://www.tvonenews.com/berita/nasional/468557-58-daerah-replikasi-sisgita-tangsel-benyamin-ungkap-manfaat-integrasi-data-tanah-dan-pajak",
        source: "tvOne News",
      },
    ],
  },
  {
    slug: "kementerian-kehutanan",
    name: { id: "Kementerian Kehutanan", en: "Ministry of Forestry" },
    scope: { id: "Publikasi program", en: "Programme publicity" },
    summary: {
      id: "Pemberitaan program pembangunan kehutanan tahun 2026 di media online, termasuk pengendalian karhutla di enam provinsi prioritas.",
      en: "Online media coverage of the 2026 forestry development programme, including forest fire control in six priority provinces.",
    },
    results: [
      {
        title: "Kemenhut Perkuat Pengendalian Karhutla di 6 Provinsi Prioritas",
        url: "https://mediaindonesia.com/humaniora/930222/kemenhut-perkuat-pengendalian-karhutla-di-6-provinsi-prioritas",
        source: "Media Indonesia",
      },
    ],
  },
  {
    slug: "kementerian-pertanian",
    name: { id: "Kementerian Pertanian", en: "Ministry of Agriculture" },
    scope: { id: "Publikasi program", en: "Programme publicity" },
    summary: {
      id: "Publikasi petani milenial di Buleleng yang mengembangkan varietas baru untuk agrowisata dengan smart green house.",
      en: "Publicity on young farmers in Buleleng developing new varieties for agrotourism in a smart greenhouse.",
    },
    results: [
      {
        title:
          "Petani Milenial Kembangkan Varietas Baru untuk Agro Wisata di Buleleng dengan Smart Green House",
        url: "https://www.medcom.id/ekonomi/bisnis/VNx06jJN-petani-milenial-kembangkan-varietas-baru-untuk-agro-wisata-di-buleleng-dengan-smart-green-house",
        source: "Medcom.id",
      },
    ],
  },
];
