/*
 * Press coverage. Sourced from the "LINK ARTIKEL" sheet — each row is a story
 * published on an external news outlet about a Renjana client project, so the
 * cards link out rather than to an internal article page.
 *
 * `source` is the outlet shown on the card; keep it in sync with `url`.
 */
export type PressEntry = {
  slug: string;
  project: string;
  title: string;
  url: string;
  source: string;
};

export const PRESS_ARTICLES: PressEntry[] = [
  {
    slug: "kemenhut-karhutla-6-provinsi",
    project: "Kementerian Kehutanan",
    title: "Kemenhut Perkuat Pengendalian Karhutla di 6 Provinsi Prioritas",
    url: "https://mediaindonesia.com/humaniora/930222/kemenhut-perkuat-pengendalian-karhutla-di-6-provinsi-prioritas",
    source: "Media Indonesia",
  },
  {
    slug: "pln-spklu-kendaraan-listrik",
    project: "PLN",
    title:
      "Konsumsi Listrik SPKLU Melonjak, PLN Perluas Infrastruktur Pengisian Kendaraan Listrik",
    url: "https://ekonomi.republika.co.id/berita/tjem5d451/konsumsi-listrik-spklu-melonjak-pln-perluas-infrastruktur-pengisian-kendaraan-listrik",
    source: "Republika",
  },
  {
    slug: "tangsel-sisgita-replikasi",
    project: "Pemerintah Kota Tangerang Selatan",
    title:
      "58 Daerah Replikasi SISGITA Tangsel, Benyamin Ungkap Manfaat Integrasi Data Tanah dan Pajak",
    url: "https://www.tvonenews.com/berita/nasional/468557-58-daerah-replikasi-sisgita-tangsel-benyamin-ungkap-manfaat-integrasi-data-tanah-dan-pajak",
    source: "tvOne News",
  },
  {
    slug: "pos-indonesia-uang-pensiun",
    project: "Pos Indonesia",
    title:
      "Jadi Tempat Ambil Uang Pensiun, Pos Indonesia: Ada Suasana Tak Tergantikan",
    url: "https://finance.detik.com/berita-ekonomi-bisnis/d-8000152/jadi-tempat-ambil-uang-pensiun-pos-indonesia-ada-suasana-tak-tergantikan",
    source: "detikFinance",
  },
  {
    slug: "pertamina-serambi-mypertamina-nataru",
    project: "Pertamina Patra Niaga",
    title:
      "Komut Pertamina Patra Niaga Tinjau Serambi MyPertamina, Pastikan Layanan Energi Andal Selama Nataru",
    url: "https://www.beritasatu.com/ekonomi/2954445/komut-pertamina-patra-niaga-tinjau-serambi-mypertamina-pastikan-layanan-energi-andal-selama-nataru",
    source: "BeritaSatu",
  },
  {
    slug: "kemensos-blt-kesra-lampung",
    project: "Kementerian Sosial",
    title: "407.701 Keluarga di Lampung Jadi Penerima BLT Kesra Rp 900 Ribu",
    url: "https://www.liputan6.com/bisnis/read/6243488/407701-keluarga-di-lampung-jadi-penerima-blt-kesra-rp-900-ribu",
    source: "Liputan6",
  },
  {
    slug: "kementan-petani-milenial-buleleng",
    project: "Kementerian Pertanian",
    title:
      "Petani Milenial Kembangkan Varietas Baru untuk Agro Wisata di Buleleng dengan Smart Green House",
    url: "https://www.medcom.id/ekonomi/bisnis/VNx06jJN-petani-milenial-kembangkan-varietas-baru-untuk-agro-wisata-di-buleleng-dengan-smart-green-house",
    source: "Medcom.id",
  },
];
