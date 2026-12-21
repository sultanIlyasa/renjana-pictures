"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRESS_ARTICLES } from "../data/articles";
import type {
  ContactDetails,
  StoryContent,
  StoryCopy,
} from "../data/siteContent";
import type { SiteLanguage } from "./content";
import styles from "./StorySections.module.css";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const ARTICLE_LOOP_COPY_COUNT = 5;
const ARTICLE_LOOP_START_COPY = 2;

const CONTACT_DETAILS: ContactDetails = {
  phoneDisplay: "0878-8210-0888",
  phoneHref: "tel:+6287882100888",
  email: "masayurenjana@gmail.com",
  emailHref: "mailto:masayurenjana@gmail.com",
  mapsUrl: "https://maps.app.goo.gl/ruMos1gTXsFq9Wx67",
};

/*
 * Client wall. Files live in /public/clients_logo as transparent PNGs; the CSS
 * renders them as cream silhouettes so 22 unrelated brand palettes stay inside
 * the screening-room system. `name` is the accessible label, not shown as text.
 */
const CLIENT_LOGOS = [
  { name: "PLN", src: "/clients_logo/pln.png" },
  // pln-mobile.png is omitted: it ships on an opaque white plate, so the
  // silhouette treatment renders it as a solid block. Re-add it once a
  // transparent version exists.
  { name: "Icon Plus", src: "/clients_logo/icon-plus.png" },
  { name: "Pertamina Patra Niaga", src: "/clients_logo/pertamina-patra-niaga.png" },
  { name: "SKK Migas", src: "/clients_logo/skk-migas.png" },
  { name: "Telkom Indonesia", src: "/clients_logo/telkom.png" },
  { name: "Pos Indonesia", src: "/clients_logo/posind.png" },
  { name: "Pospay", src: "/clients_logo/pospay.png" },
  { name: "Bank BTN", src: "/clients_logo/btn.png" },
  { name: "Taspen", src: "/clients_logo/taspen.png" },
  { name: "Danantara Indonesia", src: "/clients_logo/danantara.png" },
  { name: "Kementerian Sosial", src: "/clients_logo/kemensos.png" },
  { name: "Kementerian Pertanian", src: "/clients_logo/kementan.png" },
  { name: "Kementerian Perindustrian", src: "/clients_logo/kemenperin.png" },
  { name: "Kementerian Ketenagakerjaan", src: "/clients_logo/kemnaker.png" },
  { name: "KLHK", src: "/clients_logo/klhk.png" },
  { name: "Badan Pangan Nasional", src: "/clients_logo/badan-pangan-nasional.png" },
  { name: "BP2MI", src: "/clients_logo/bp2mi.png" },
  { name: "BAZNAS", src: "/clients_logo/baznas.png" },
  { name: "KDMP", src: "/clients_logo/kdmp.png" },
  { name: "MSC", src: "/clients_logo/msc.png" },
  { name: "Kota Tangerang Selatan", src: "/clients_logo/kota-tangerang-selatan.png" },
] as const;

const CLIENT_LOGO_NAMES = CLIENT_LOGOS.map((client) => client.name).join(", ");

const STORY_COPY: Record<SiteLanguage, StoryCopy> = {
  id: {
    servicesCredit: "Bukan vendor produksi",
    servicesTitle: "Setiap Karya Punya Cara untuk Bercerita.",
    servicesLead:
      "Kami menemukan pendekatan terbaik untuk membawa ide, pesan, dan emosi menjadi pengalaman visual yang utuh.",
    services: [
      {
        label: "Siaran",
        title: "Kami Membuat Momen Tetap Terhubung.",
        body: "Dari event hingga live broadcast, kami menangani kebutuhan produksi siaran agar pesan tersampaikan tanpa jeda.",
        details: ["Multi-kamera", "Event film", "Paket siaran"],
      },
      {
        label: "Film",
        title: "Yang Ingin Diceritakan, Kami Hidupkan.",
        body: "Mengolah fakta, ide, dan pengalaman menjadi cerita visual yang memiliki karakter.",
        details: ["Treatment", "Produksi", "Penyutradaraan"],
      },
      {
        label: "Iklan",
        title: "Membuat Pesan Terpatri di Ingatan.",
        body: "TVC, digital advertising, dan branded content yang menggabungkan ide kreatif dengan visual yang kuat.",
        details: ["TVC", "Cutdown", "Post production"],
      },
    ],
    reelCredit: "Kanal Renjana Pictures",
    reelTitle: "Showcase yang bisa terus berputar.",
    reelBody:
      "Pilihan karya terbaru dari kanal YouTube Renjana Pictures: showreel, TVC, dokumenter, dan liputan acara.",
    reelSkip: "Lewati reel",
    reelPrev: "Reel sebelumnya",
    reelNext: "Reel berikutnya",
    reels: [
      {
        youtubeId: "VLI_2dzhwfk",
        label: "Showreel",
        title: "Showreel 2026",
        body: "Rangkuman film, iklan, konten digital, dan produksi live sepanjang satu tahun kerja.",
      },
      {
        youtubeId: "KOCvRpbjPS0",
        label: "TVC",
        title: "Nyalakan Baktimu - Episode 1",
        body: "TVC Ramadan PLN 2025 tentang bakti yang terus menyala di balik layanan listrik.",
      },
      {
        youtubeId: "7z-sRKBHXMA",
        label: "TVC",
        title: "Nyalakan Baktimu - Episode 2",
        body: "Episode kedua kampanye Ramadan PLN dengan tempo cerita yang lebih personal.",
      },
      {
        youtubeId: "KPDQWem98UE",
        label: "TVC",
        title: "BLTS Kesra POSIND",
        body: "Spot penyaluran bantuan sosial POSIND yang disiapkan untuk tayang lintas kanal.",
      },
      {
        youtubeId: "QI6waOJE1lg",
        label: "Dokumenter",
        title: "Operasi Katarak - Jambi",
        body: "Dokumenter layanan kesehatan Kementerian Sosial yang diikuti langsung di lapangan.",
      },
      {
        youtubeId: "krriOaGOfs4",
        label: "Event film",
        title: "Pertamina SMEXPO Merah Putih",
        body: "Highlight pameran UMKM Pertamina dengan ritme panggung dan keramaian pengunjung.",
      },
      {
        youtubeId: "y3_ySPion1w",
        label: "Event film",
        title: "Eventure PLN 2025",
        body: "Liputan acara PLN dengan multi-kamera dan edit yang menjaga tempo ruangan.",
      },
      {
        youtubeId: "jOrObQGOg0M",
        label: "Event film",
        title: "PLN Mobile Color Run",
        body: "Highlight resmi color run PLN Mobile di Palembang, dari start sampai panggung utama.",
      },
      {
        youtubeId: "LdC_F-qJRo0",
        label: "Company profile",
        title: "Emergency Charging Mobile",
        body: "Profil layanan ECM PLN UID Jawa Barat dari sisi kesiapan tim di lapangan.",
      },
      {
        youtubeId: "Q7SQW7GTYrU",
        label: "Kampanye",
        title: "Hari Ibu 2025",
        body: "Film pendek Kementerian Sosial untuk peringatan Hari Ibu tingkat nasional.",
      },
      {
        youtubeId: "4FSTy9n3cWI",
        label: "Testimoni",
        title: "Testimoni Pelanggan MT Haryono",
        body: "Testimoni pelanggan Pertamina Patra Niaga yang diambil langsung di lokasi layanan.",
      },
      {
        youtubeId: "PMROGeK63yA",
        label: "Dialog",
        title: "Dialog BSU Kemnaker",
        body: "Format dialog bersama Dirjen Kemnaker untuk menjelaskan program BSU 2025.",
      },
    ],
    statsCredit: "Ruang Karya",
    statsTitle: "Kumpulan karya yang lahir dari proses, kolaborasi, dan cerita.",
    stats: [
      { value: 48, suffix: "h", label: "arah editorial pertama" },
      { value: 12, suffix: "+", label: "format turunan kampanye" },
      { value: 4, suffix: "K", label: "master siap tayang" },
      { value: 30, suffix: "s", label: "hero spot cutdown" },
    ],
    testimonialCredit: "Kata partner",
    testimonialTitle: "Catatan produksi dalam gambar.",
    testimonials: [
      {
        image: "/work/flame.jpg",
        alt: "Frame hangat dari produksi kampanye",
        eyebrow: "Artikel placeholder",
        title: "Membaca warna sebelum kamera bergerak.",
        body:
          "Placeholder artikel pendek tentang bagaimana look, wardrobe, dan blocking dipakai untuk membangun rasa kampanye.",
        caption: "Caption gambar: referensi frame hangat untuk artikel kampanye.",
      },
      {
        image: "/work/rain.jpg",
        alt: "Frame hujan dari produksi iklan",
        eyebrow: "Artikel placeholder",
        title: "Ketika Atmosfer Menjadi Bahasa Visual.",
        body:
          "Placeholder artikel tentang ritme produksi, detail air, dan cara membuat suasana tetap terbaca di layar.",
        caption: "Caption gambar: placeholder mood hujan untuk artikel TVC.",
      },
      {
        image: "/work/water.jpg",
        alt: "Frame air dari reel produk",
        eyebrow: "Artikel placeholder",
        title: "Detail kecil yang membuat produk terasa mewah.",
        body:
          "Placeholder artikel tentang macro movement, tekstur, dan pacing untuk membuat produk terasa lebih bernilai.",
        caption: "Caption gambar: placeholder tekstur air untuk artikel produk.",
      },
    ],
    articleCredit: "Liputan media",
    articleTitle: "Cerita, Insight, dan Perspektif.",
    articlePrev: "Artikel sebelumnya",
    articleNext: "Artikel berikutnya",
    articleCta: "Baca di media",
    /* Always overridden with PRESS_ARTICLES; kept to satisfy StoryCopy. */
    articles: PRESS_ARTICLES,
    contactCredit: "Kontak langsung",
    contactTitle: "Bawa brief berikutnya ke Renjana.",
    contactBody:
      "Kirim detail awal lewat form, atau hubungi langsung lewat telepon, email, dan titik lokasi yang sudah aktif.",
    contactInfoLabel: "Kontak Renjana",
    contactLinks: {
      phone: "No Telp",
      email: "Email",
      maps: "Maps",
    },
    contactMapTitle: "Renjana di Google Maps",
    contactMapBody: "Buka lokasi untuk rute, estimasi perjalanan, dan titik temu produksi.",
    fields: {
      name: "Nama",
      namePlaceholder: "Nama Anda",
      email: "Email",
      emailPlaceholder: "anda@studio.com",
      project: "Proyek",
      projectPlaceholder: "Siaran, film, iklan, atau format lain yang belum punya nama.",
      submit: "Kirim brief",
      sending: "Mengirim",
      toast: "Brief tersimpan di demo. Form ini tidak mengirim data.",
    },
    footerBrand: "Renjana Pictures",
    footerCredit: "Demo built by Sarikaya Labs",
  },
  en: {
    servicesCredit: "Production house, not vendor deck",
    servicesTitle: "Every Piece of Work Has Its Own Way of Telling a Story.",
    servicesLead:
      "We find the right approach to turn ideas, messages, and emotion into one complete visual experience.",
    services: [
      {
        label: "Broadcast",
        title: "We Keep the Moment Connected.",
        body: "From events to live broadcast, we handle the production so the message lands without a gap.",
        details: ["Multi-camera units", "Event films", "Live packages"],
      },
      {
        label: "Film",
        title: "Whatever You Want to Say, We Bring It to Life.",
        body: "Turning facts, ideas, and experience into visual stories with real character.",
        details: ["Treatment", "Production", "Direction"],
      },
      {
        label: "Advertising",
        title: "Making the Message Stop in Memory.",
        body: "TVC, digital advertising, and branded content that pair a creative idea with strong visuals.",
        details: ["TVC", "Social cutdowns", "Post production"],
      },
    ],
    reelCredit: "Renjana Pictures channel",
    reelTitle: "A showcase that keeps looping.",
    reelBody:
      "Recent work from the Renjana Pictures YouTube channel: showreels, spots, documentary, and event films.",
    reelSkip: "Skip reel",
    reelPrev: "Previous reel",
    reelNext: "Next reel",
    reels: [
      {
        youtubeId: "VLI_2dzhwfk",
        label: "Showreel",
        title: "Showreel 2026",
        body: "A year of film, commercial, digital content, and live production in one cut.",
      },
      {
        youtubeId: "KOCvRpbjPS0",
        label: "Television spot",
        title: "Nyalakan Baktimu - Episode 1",
        body: "A PLN Ramadan spot about the quiet service that keeps the lights on.",
      },
      {
        youtubeId: "7z-sRKBHXMA",
        label: "Television spot",
        title: "Nyalakan Baktimu - Episode 2",
        body: "The campaign's second episode, told at a closer and more personal range.",
      },
      {
        youtubeId: "KPDQWem98UE",
        label: "Television spot",
        title: "BLTS Kesra POSIND",
        body: "A POSIND social-aid spot cut for delivery across every channel.",
      },
      {
        youtubeId: "QI6waOJE1lg",
        label: "Documentary",
        title: "Cataract Surgery Programme - Jambi",
        body: "A Ministry of Social Affairs health-service documentary followed on the ground.",
      },
      {
        youtubeId: "krriOaGOfs4",
        label: "Event film",
        title: "Pertamina SMEXPO Merah Putih",
        body: "Exhibition highlight carrying the pace of the stage and the crowd.",
      },
      {
        youtubeId: "y3_ySPion1w",
        label: "Event film",
        title: "Eventure PLN 2025",
        body: "Multi-camera PLN event coverage edited to hold the tempo of the room.",
      },
      {
        youtubeId: "jOrObQGOg0M",
        label: "Event film",
        title: "PLN Mobile Color Run",
        body: "The official highlight film for PLN Mobile's Palembang color run.",
      },
      {
        youtubeId: "LdC_F-qJRo0",
        label: "Company profile",
        title: "Emergency Charging Mobile",
        body: "PLN West Java's mobile charging service, told from field readiness.",
      },
      {
        youtubeId: "Q7SQW7GTYrU",
        label: "Campaign",
        title: "Mother's Day 2025",
        body: "A short film for the Ministry of Social Affairs' national Mother's Day.",
      },
      {
        youtubeId: "4FSTy9n3cWI",
        label: "Testimonial",
        title: "Customer Testimony, MT Haryono",
        body: "Pertamina Patra Niaga customer testimony, shot on the service floor.",
      },
      {
        youtubeId: "PMROGeK63yA",
        label: "Interview",
        title: "BSU Dialogue with Kemnaker",
        body: "An interview format with Kemnaker's Director General on the 2025 BSU programme.",
      },
    ],
    statsCredit: "Operational calm",
    statsTitle: "The craft is atmospheric. The delivery is exact.",
    stats: [
      { value: 48, suffix: "h", label: "first editorial direction" },
      { value: 12, suffix: "+", label: "delivery formats per campaign" },
      { value: 4, suffix: "K", label: "broadcast-ready mastering" },
      { value: 30, suffix: "s", label: "hero spot cutdowns" },
    ],
    testimonialCredit: "Partner notes",
    testimonialTitle: "Production notes, framed.",
    testimonials: [
      {
        image: "/work/flame.jpg",
        alt: "Warm campaign production frame",
        eyebrow: "Placeholder article",
        title: "Reading color before the camera moves.",
        body:
          "Placeholder short article on how look, wardrobe, and blocking can build a campaign's emotional world.",
        caption: "Image caption: warm campaign frame used as article placeholder.",
      },
      {
        image: "/work/rain.jpg",
        alt: "Rain-lit advertising production frame",
        eyebrow: "Placeholder article",
        title: "When weather becomes visual language.",
        body:
          "Placeholder article about production rhythm, water detail, and keeping atmosphere readable on screen.",
        caption: "Image caption: rain mood placeholder for a TVC article.",
      },
      {
        image: "/work/water.jpg",
        alt: "Water texture from a product reel",
        eyebrow: "Placeholder article",
        title: "Small details that make product films feel expensive.",
        body:
          "Placeholder article about macro movement, texture, and pacing for object-led launch films.",
        caption: "Image caption: water texture placeholder for product article.",
      },
    ],
    articleCredit: "In the press",
    articleTitle: "Stories, Insight, and Perspective.",
    articlePrev: "Previous article",
    articleNext: "Next article",
    articleCta: "Read the coverage",
    /* Always overridden with PRESS_ARTICLES; kept to satisfy StoryCopy. */
    articles: PRESS_ARTICLES,
    contactCredit: "Direct contact",
    contactTitle: "Bring the next brief to Renjana.",
    contactBody:
      "Send the early details through the form, or reach the studio directly by phone, email, and the active map point.",
    contactInfoLabel: "Renjana contact",
    contactLinks: {
      phone: "Phone",
      email: "Email",
      maps: "Maps",
    },
    contactMapTitle: "Renjana on Google Maps",
    contactMapBody: "Open the location for routes, travel estimates, and production meeting points.",
    fields: {
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@studio.com",
      project: "Project",
      projectPlaceholder: "Broadcast, film, advertising, or something stranger.",
      submit: "Send the brief",
      sending: "Sending",
      toast: "Message staged. This demo form does not send anywhere.",
    },
    footerBrand: "Renjana Pictures",
    footerCredit: "Demo built by Sarikaya Labs",
  },
};

function youtubeSrc(id: string) {
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
    loop: "1",
    playlist: id,
  });
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}

function getStoryCopy(language: SiteLanguage, content?: StoryContent) {
  const fallback = STORY_COPY[language];

  return {
    ...fallback,
    ...content,
    contactLinks: {
      ...fallback.contactLinks,
      ...content?.contactLinks,
    },
    fields: {
      ...fallback.fields,
      ...content?.fields,
    },
    services: content?.services?.length ? content.services : fallback.services,
    reels: content?.reels?.length ? content.reels : fallback.reels,
    stats: content?.stats?.length ? content.stats : fallback.stats,
    testimonials: content?.testimonials?.length
      ? content.testimonials
      : fallback.testimonials,
    articles: content?.articles?.length ? content.articles : fallback.articles,
  } satisfies StoryCopy;
}

function getLoopStartPosition(total: number) {
  return total > 1 ? total : 0;
}

function getLoopIndex(position: number, total: number) {
  if (total < 1) return 0;
  return ((position % total) + total) % total;
}

function getNormalizedLoopPosition(position: number, total: number) {
  if (total < 2) return position;
  if (position < total) return position + total;
  if (position >= total * 2) return position - total;
  return position;
}

function getArticleLoopStartPosition(total: number) {
  return total > 1 ? total * ARTICLE_LOOP_START_COPY : 0;
}

function getArticleNormalizedLoopPosition(position: number, total: number) {
  if (total < 2) return position;

  const lowBoundary = total;
  const highBoundary = total * (ARTICLE_LOOP_COPY_COUNT - 1);
  const offset = total * ARTICLE_LOOP_START_COPY;

  if (position < lowBoundary) return position + offset;
  if (position >= highBoundary) return position - offset;
  return position;
}

function getLoopItems<T>(
  items: T[],
  copyCount = 3,
  primaryCopyIndex = Math.floor(copyCount / 2),
) {
  if (items.length < 2) {
    return items.map((item, index) => ({
      item,
      index,
      isClone: false,
      key: `item-${index}`,
      position: index,
    }));
  }

  return Array.from({ length: copyCount }, (_, copyIndex) => copyIndex).flatMap((copyIndex) =>
    items.map((item, index) => ({
      item,
      index,
      isClone: copyIndex !== primaryCopyIndex,
      key: `copy-${copyIndex}-item-${index}`,
      position: copyIndex * items.length + index,
    })),
  );
}

export default function StorySections({
  content,
  language,
}: {
  content?: StoryContent;
  language: SiteLanguage;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLElement>(null);
  const reelShellRef = useRef<HTMLDivElement>(null);
  const articleShellRef = useRef<HTMLDivElement>(null);
  const reelJumpRef = useRef(true);
  const articleJumpRef = useRef(true);
  const [formState, setFormState] = useState<"idle" | "sending" | "sent">("idle");
  const copy = getStoryCopy(language, {
    ...content,
    articles: PRESS_ARTICLES,
  });
  const contactDetails = {
    ...CONTACT_DETAILS,
    ...content?.contactDetails,
  };
  const flipHint = language === "id" ? "Lihat detail" : "View details";
  const clientLogoCopy =
    language === "id"
      ? {
          credit: "JEJAK KARYA",
          title: "Mereka yang mempercayakan ceritanya kepada kami.",
          aria: `Klien Renjana: ${CLIENT_LOGO_NAMES}`,
        }
      : {
          credit: "Selected collaborations",
          title: "Names that have shared the frame.",
          aria: `Renjana clients: ${CLIENT_LOGO_NAMES}`,
        };
  const reelCount = copy.reels.length;
  const articleCount = copy.articles.length;
  const [reelPosition, setReelPosition] = useState(() =>
    getLoopStartPosition(reelCount),
  );
  const [articlePosition, setArticlePosition] = useState(() =>
    getArticleLoopStartPosition(articleCount),
  );
  const reelIndex = getLoopIndex(reelPosition, reelCount);
  const articleIndex = getLoopIndex(articlePosition, articleCount);
  const reelLoopItems = getLoopItems(copy.reels);
  const articleLoopItems = getLoopItems(
    copy.articles,
    ARTICLE_LOOP_COPY_COUNT,
    ARTICLE_LOOP_START_COPY,
  );

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || reelCount < 2) return;

    const timer = window.setInterval(() => {
      setReelPosition((current) => current + 1);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [reelCount]);

  useIsomorphicLayoutEffect(() => {
    const shell = reelShellRef.current;
    if (!shell) return;

    const cards = shell.querySelectorAll<HTMLElement>("[data-reel-card]");
    const target = cards[reelPosition];
    if (!target) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shouldJump = reelJumpRef.current;
    reelJumpRef.current = false;
    shell.scrollTo({
      left: target.offsetLeft - (shell.clientWidth - target.clientWidth) / 2,
      behavior: reduce || shouldJump ? "auto" : "smooth",
    });

    const normalizedPosition = getNormalizedLoopPosition(reelPosition, reelCount);
    if (normalizedPosition === reelPosition) return;

    const resetTimer = window.setTimeout(
      () => {
        reelJumpRef.current = true;
        setReelPosition(normalizedPosition);
      },
      reduce ? 0 : 620,
    );

    return () => window.clearTimeout(resetTimer);
  }, [reelCount, reelPosition]);

  useIsomorphicLayoutEffect(() => {
    const shell = articleShellRef.current;
    if (!shell) return;

    const cards = shell.querySelectorAll<HTMLElement>("[data-article-card]");
    const target = cards[articlePosition];
    if (!target) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shouldJump = articleJumpRef.current;
    articleJumpRef.current = false;
    shell.scrollTo({
      left: target.offsetLeft - (shell.clientWidth - target.clientWidth) / 2,
      behavior: reduce || shouldJump ? "auto" : "smooth",
    });

    const normalizedPosition = getArticleNormalizedLoopPosition(
      articlePosition,
      articleCount,
    );
    if (normalizedPosition === articlePosition) return;

    const resetTimer = window.setTimeout(
      () => {
        articleJumpRef.current = true;
        setArticlePosition(normalizedPosition);
      },
      reduce ? 0 : 320,
    );

    return () => window.clearTimeout(resetTimer);
  }, [articleCount, articlePosition]);

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-service-card]", {
          y: 54,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: "[data-service-grid]",
            start: "top 78%",
            once: true,
          },
        });

        gsap.from("[data-soft-reveal]", {
          y: 36,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: "[data-soft-reveal-root]",
            start: "top 78%",
            once: true,
          },
        });

        gsap.utils.toArray<HTMLElement>("[data-stat-value]").forEach((el) => {
          const target = Number(el.dataset.target ?? 0);
          const suffix = el.dataset.suffix ?? "";
          const obj = { value: 0 };

          gsap.to(obj, {
            value: target,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 72%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(obj.value)}${suffix}`;
            },
          });
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.utils.toArray<HTMLElement>("[data-stat-value]").forEach((el) => {
          el.textContent = `${el.dataset.target ?? "0"}${el.dataset.suffix ?? ""}`;
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const moveReel = (direction: 1 | -1) => {
    if (reelCount < 2) return;
    setReelPosition((current) => current + direction);
  };

  const moveArticle = (direction: 1 | -1) => {
    if (articleCount < 2) return;
    setArticlePosition((current) => current + direction);
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (formState === "sending") return;
    setFormState("sending");
    window.setTimeout(() => setFormState("sent"), 900);
    window.setTimeout(() => setFormState("idle"), 3800);
    event.currentTarget.reset();
  };

  const statsSection = (
    <section ref={statsRef} id="stats" className={styles.stats} aria-labelledby="stats-title">
      <div className={styles.inner}>
        <div className={styles.statsHeader}>
          <span className={styles.credit}>{copy.statsCredit}</span>
          <h2 id="stats-title" className={styles.sectionTitle}>
            {copy.statsTitle}
          </h2>
        </div>

        <div className={styles.statGrid}>
          {copy.stats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <span
                data-stat-value
                data-target={stat.value}
                data-suffix={stat.suffix}
                className={styles.statValue}
              >
                0{stat.suffix}
              </span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <div ref={rootRef}>
      <section id="services" className={styles.services} aria-labelledby="services-title">
        <div className={styles.inner}>
          <div className={styles.serviceIntro}>
            <span className={styles.credit}>{copy.servicesCredit}</span>
            <h2 id="services-title" className={styles.sectionTitle}>
              {copy.servicesTitle}
            </h2>
            <p className={styles.lead}>{copy.servicesLead}</p>
          </div>

          <div className={styles.serviceGrid} data-service-grid>
            {copy.services.map((service, index) => (
              <article
                key={service.label}
                className={styles.serviceCard}
                data-service-card
                tabIndex={0}
              >
                <div className={styles.flipInner}>
                  <div className={`${styles.flipFace} ${styles.flipFront}`}>
                    <span className={styles.serviceIndex}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <span className={styles.serviceLabel}>{service.label}</span>
                      <h3>{service.title}</h3>
                    </div>
                    <span className={styles.flipCue} aria-hidden="true">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3 12a9 9 0 1 0 3-6.7M3 4v4h4" />
                      </svg>
                      {flipHint}
                    </span>
                  </div>
                  <div className={`${styles.flipFace} ${styles.flipBack}`}>
                    <p className={styles.flipBody}>{service.body}</p>
                    <ul>
                      {service.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className={styles.horizontal} aria-labelledby="work-title">
        <div className={styles.horizontalHeader}>
          <div>
            <span className={styles.credit}>{copy.reelCredit}</span>
            <h2 id="work-title" className={styles.horizontalTitle}>
              {copy.reelTitle}
            </h2>
            <p>{copy.reelBody}</p>
          </div>
        </div>

        <div ref={reelShellRef} className={styles.reelShell}>
          <div className={styles.reelTrack}>
            {reelLoopItems.map(({ item: panel, isClone, key, position }) => (
              <article
                key={key}
                aria-hidden={isClone}
                data-reel-card
                data-active={position === reelPosition}
                data-loop-position={position}
                className={styles.reelPanel}
              >
                <div className={styles.youtubeFrame}>
                  <iframe
                    src={youtubeSrc(panel.youtubeId)}
                    title={`${panel.title} - ${panel.label}`}
                    loading="lazy"
                    tabIndex={isClone ? -1 : undefined}
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
                <div className={styles.reelCopy}>
                  <span>{panel.label}</span>
                  <h3>{panel.title}</h3>
                  <p>{panel.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.carouselBar}>
          <button
            type="button"
            onClick={() => moveReel(-1)}
            aria-label={copy.reelPrev}
            disabled={reelCount < 2}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <span>
            {String(reelIndex + 1).padStart(2, "0")} /{" "}
            {String(copy.reels.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => moveReel(1)}
            aria-label={copy.reelNext}
            disabled={reelCount < 2}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </section>

      <section
        id="quote"
        className={styles.quote}
        aria-labelledby="quote-title"
        data-soft-reveal-root
      >
        <div className={styles.inner}>
          <div className={styles.testimonialHeader} data-soft-reveal>
            <span className={styles.credit}>{copy.testimonialCredit}</span>
            <h2 id="quote-title" className={styles.sectionTitle}>
              {copy.testimonialTitle}
            </h2>
          </div>

          <div className={styles.testimonialGrid}>
            {copy.testimonials.map((testimonial) => (
              <figure
                key={testimonial.title}
                className={styles.testimonial}
                data-soft-reveal
              >
                <div className={styles.testimonialImage}>
                  <Image
                    src={testimonial.image}
                    alt={testimonial.alt}
                    width={720}
                    height={480}
                    sizes="(max-width: 1060px) 100vw, 33vw"
                  />
                </div>
                <figcaption className={styles.testimonialCaption}>
                  {testimonial.caption}
                </figcaption>
                <article className={styles.testimonialArticle}>
                  <span>{testimonial.eyebrow}</span>
                  <h3>{testimonial.title}</h3>
                  <p>{testimonial.body}</p>
                </article>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.news} aria-labelledby="news-title">
        <div className={styles.inner}>
          <div className={styles.newsHeader}>
            <div>
              <span className={styles.credit}>{copy.articleCredit}</span>
              <h2 id="news-title" className={styles.sectionTitle}>
                {copy.articleTitle}
              </h2>
            </div>
            <div className={styles.articleControls}>
              <button
                type="button"
                onClick={() => moveArticle(-1)}
                aria-label={copy.articlePrev}
                disabled={articleCount < 2}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <span>
                {String(articleIndex + 1).padStart(2, "0")} /{" "}
                {String(copy.articles.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => moveArticle(1)}
                aria-label={copy.articleNext}
                disabled={articleCount < 2}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          <div ref={articleShellRef} className={styles.articleCarousel}>
            <div className={styles.articleTrack}>
              {articleLoopItems.map(({ item: article, isClone, key, position }) => {
                const isHiddenClone = isClone && position !== articlePosition;

                return (
                  <article
                    key={key}
                    aria-hidden={isHiddenClone}
                    data-article-card
                    data-active={position === articlePosition}
                    data-loop-position={position}
                    className={styles.article}
                  >
                    <p className={styles.articleCaption}>{article.project}</p>
                    <div className={styles.articleBody}>
                      <span>{article.source}</span>
                      <h3>{article.title}</h3>
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={isHiddenClone ? -1 : undefined}
                      >
                        <span>{copy.articleCta}</span>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M7 17 17 7M9 7h8v8" />
                        </svg>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {statsSection}

      <section
        className={styles.clientLogos}
        aria-labelledby="client-logos-title"
      >
        <div className={styles.clientLogoHeader}>
          <span className={styles.credit}>{clientLogoCopy.credit}</span>
          <h2 id="client-logos-title">{clientLogoCopy.title}</h2>
        </div>

        <p className={styles.visuallyHidden}>{clientLogoCopy.aria}</p>
        <div className={styles.clientLogoViewport} aria-hidden="true">
          <div className={styles.clientLogoTrack}>
            {[0, 1].map((groupIndex) => (
              <div className={styles.clientLogoGroup} key={groupIndex}>
                {CLIENT_LOGOS.map((client) => (
                  <div
                    className={styles.clientLogo}
                    key={client.name}
                    title={client.name}
                  >
                    <Image src={client.src} alt="" fill sizes="200px" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className={styles.contact} aria-labelledby="contact-title">
        <div className={styles.contactInner}>
          <div className={styles.contactCopy}>
            <span className={styles.credit}>{copy.contactCredit}</span>
            <h2 id="contact-title">{copy.contactTitle}</h2>
            <p>{copy.contactBody}</p>
            <div className={styles.contactLinks} aria-label={copy.contactInfoLabel}>
              <a href={contactDetails.phoneHref}>
                <span>{copy.contactLinks.phone}</span>
                <strong>{contactDetails.phoneDisplay}</strong>
              </a>
              <a href={contactDetails.emailHref}>
                <span>{copy.contactLinks.email}</span>
                <strong>{contactDetails.email}</strong>
              </a>
              <a
                href={contactDetails.mapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span>{copy.contactLinks.maps}</span>
                <strong>{copy.contactMapTitle}</strong>
              </a>
            </div>
          </div>

          <form className={styles.form} onSubmit={onSubmit}>
            <label>
              <span>{copy.fields.name}</span>
              <input name="name" type="text" placeholder={copy.fields.namePlaceholder} required />
            </label>
            <label>
              <span>{copy.fields.email}</span>
              <input
                name="email"
                type="email"
                placeholder={copy.fields.emailPlaceholder}
                required
              />
            </label>
            <label>
              <span>{copy.fields.project}</span>
              <textarea
                name="message"
                rows={4}
                placeholder={copy.fields.projectPlaceholder}
                required
              />
            </label>
            <button type="submit" disabled={formState === "sending"}>
              {formState === "sending" ? copy.fields.sending : copy.fields.submit}
            </button>
            <p className={styles.toast} data-visible={formState === "sent"}>
              {copy.fields.toast}
            </p>
          </form>
        </div>

        <footer className={styles.footer}>
          <span>{copy.footerBrand}</span>
          <span>{copy.footerCredit}</span>
        </footer>
      </section>
    </div>
  );
}
