import { FaYoutube, FaFacebook } from "react-icons/fa";
import {
  RxDiscordLogo,
  RxGithubLogo,
  RxInstagramLogo,
  RxTwitterLogo,
  RxLinkedinLogo,
} from "react-icons/rx";

export const SKILL_DATA = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "Tailwind CSS",
    image: "tailwind.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "TypeScript",
    image: "ts.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Next.js",
    image: "next.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Framer Motion",
    image: "framer.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
  {
    skill_name: "Figma",
    image: "figma.png",
    width: 50,
    height: 50,
  },
  {
    skill_name: "Docker",
    image: "docker.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Redux",
    image: "redux.png",
    width: 80,
    height: 80,
  },
] as const;

export const SOCIALS = [
  {
    name: "Instagram",
    icon: RxInstagramLogo,
    link: "https://instagram.com",
  },
  {
    name: "Facebook",
    icon: FaFacebook,
    link: "https://facebook.com",
  },
  {
    name: "Twitter",
    icon: RxTwitterLogo,
    link: "https://twitter.com",
  },
] as const;

export const FRONTEND_SKILL = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "Tailwind CSS",
    image: "tailwind.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Material UI",
    image: "mui.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Redux",
    image: "redux.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React Query",
    image: "reactquery.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "TypeScript",
    image: "ts.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Next.js",
    image: "next.png",
    width: 80,
    height: 80,
  },
] as const;

export const BACKEND_SKILL = [
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Express.js",
    image: "express.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
  {
    skill_name: "Firebase",
    image: "firebase.png",
    width: 55,
    height: 55,
  },
  {
    skill_name: "PostgreSQL",
    image: "postgresql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "MySQL",
    image: "mysql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Prisma",
    image: "prisma.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Graphql",
    image: "graphql.png",
    width: 80,
    height: 80,
  },
] as const;

export const FULLSTACK_SKILL = [
  {
    skill_name: "React Native",
    image: "reactnative.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Tauri",
    image: "tauri.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Docker",
    image: "docker.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Figma",
    image: "figma.png",
    width: 50,
    height: 50,
  },
] as const;

export const OTHER_SKILL = [
  {
    skill_name: "Go",
    image: "go.png",
    width: 60,
    height: 60,
  },
] as const;

export const PROJECTS = [
  {
    title: "Kurumsal Web Tasarım",
    description:
      "Modern ve şık bir kurumsal web sitesi tasarımı. Müşteriniz için tamamen özel tasarlanmış, mobil uyumlu ve SEO dostu bir web deneyimi sunuyoruz. Hızlı yüklenen, kullanıcı dostu arayüz ile markanızı dijitalde en iyi şekilde temsil edin.",
    image: "/projects/project-1.png",
    link: "https://example.com",
  },
  {
    title: "E-Ticaret Çözümleri",
    description:
      "Güçlü ve güvenli e-ticaret platformları geliştiriyoruz. Ürün yönetimi, ödeme sistemleri, kargo entegrasyonu ve SEO优化u ile online satışlarınızı artırın. Kolay yönetilebilir panel ile işletmenizi dijital dünyaya taşıyın.",
    image: "/projects/project-2.png",
    link: "https://example.com",
  },
  {
    title: "SEO & Performans优化u",
    description:
      "Google'da üst sıralara çıkmak için kapsamlı SEO stratejileri oluşturuyoruz. Teknik SEO, içerik优化u, backlink stratejisi ve performans iyileştirmeleri ile organik trafiğinizi artırarak işletmenizin büyümesine katkı sağlıyoruz.",
    image: "/projects/project-3.png",
    link: "https://example.com",
  },
] as const;

export const SEO_PACKAGES = [
  {
    name: "Başlangıç",
    price: "₺4.999",
    description:
      "Küçük işletmeler ve yeni başlayanlar için temel SEO优化u hizmeti.",
    features: [
      "Site içi SEO analiz ve raporlama",
      "Anahtar kelime araştırması (20 kelime)",
      "Meta başlık ve açıklama优化u",
      "Teknik SEO kontrolü",
      "Google Search Console kurulumu",
      "Aylık performans raporu",
    ],
  },
  {
    name: "Profesyonel",
    price: "₺9.999",
    description:
      "Büyümek isteyen işletmeler için kapsamlı SEO stratejisi ve优化u.",
    popular: true,
    features: [
      "Başlangıç paketindeki tüm hizmetler",
      "Anahtar kelime araştırması (50 kelime)",
      "İçerik stratejisi ve优化u",
      "Teknik SEO iyileştirmeleri",
      "Backlink stratejisi (10 link/ay)",
      "Rekabet analizi",
      "Yerel SEO优化u",
      "Haftalık performans raporu",
      "Öncelikli destek",
    ],
  },
  {
    name: "Premium",
    price: "₺19.999",
    description:
      "Maksimum büyüme hedefleyen firmalar için tam kapsamlı SEO ve web tasarım.",
    features: [
      "Profesyonel paketindeki tüm hizmetler",
      "Anahtar kelime araştırması (sınırsız)",
      "Özel içerik üretimi (8 yazı/ay)",
      "Backlink stratejisi (25 link/ay)",
      "E-ticaret SEO优化u",
      "UX/UI danışmanlığı",
      "A/B testi ve dönüşüm优化u",
      "Günlük izleme ve anlık uyarılar",
      "Dedike SEO uzmanı",
      "7/24 öncelikli destek",
    ],
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Hizmetlerimiz",
    data: [
      {
        name: "SEO Hizmetleri",
        icon: null,
        link: "#services",
      },
      {
        name: "Web Tasarım",
        icon: null,
        link: "#services",
      },
      {
        name: "E-Ticaret Çözümleri",
        icon: null,
        link: "#services",
      },
    ],
  },
  {
    title: "Sosyal Medya",
    data: [
      {
        name: "Instagram",
        icon: RxInstagramLogo,
        link: "https://instagram.com",
      },
      {
        name: "Facebook",
        icon: FaFacebook,
        link: "https://facebook.com",
      },
      {
        name: "Twitter",
        icon: RxTwitterLogo,
        link: "https://twitter.com",
      },
    ],
  },
  {
    title: "Kurumsal",
    data: [
      {
        name: "Hakkımızda",
        icon: null,
        link: "#about-me",
      },
      {
        name: "Blog",
        icon: null,
        link: "#blog",
      },
      {
        name: "İletişim",
        icon: null,
        link: "mailto:info@example.com",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "Hakkımızda",
    link: "#about-me",
  },
  {
    title: "Hizmetler",
    link: "#skills",
  },
  {
    title: "Projeler",
    link: "#projects",
  },
] as const;

export const LINKS = {
  sourceCode: "mailto:info@example.com",
};
