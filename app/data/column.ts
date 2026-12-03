export type ColumnCategory = "MATERIAL" | "PROCESS" | "KNOWLEDGE" | "PROJECT";

export interface ColumnArticle {
  slug: string;
  category: ColumnCategory;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  featured?: boolean;
}

export const columnCategories = [
  { label: "Latest", value: "Latest" },
  { label: "Material", value: "MATERIAL" },
  { label: "Process", value: "PROCESS" },
  { label: "Knowledge", value: "KNOWLEDGE" },
  { label: "Project", value: "PROJECT" },
] as const;

export const columnArticles: ColumnArticle[] = [
  {
    slug: "frp-sculpture-process",
    category: "MATERIAL",
    title: "FRP 조형물은 어떤 과정을 거쳐 만들어질까?",
    description:
      "소재의 특성부터 몰드 제작, 성형, 후가공까지 FRP 조형물 제작의 과정을 살펴봅니다.",
    thumbnail: "/imgs/column/frp-thumb.webp",
    publishedAt: "2026.11.16",
    featured: true,
  },
  {
    slug: "eps-sculpture-process",
    category: "MATERIAL",
    title: "EPS 조형물의 가공과 제작 방식",
    description:
      "EPS 소재의 특징과 CNC 가공, 수작업 조각을 활용한 조형물 제작을 소개합니다.",
    thumbnail: "/imgs/column/eps-thumb.webp",
    publishedAt: "2026.11.12",
  },
  {
    slug: "inflatable-sculpture-process",
    category: "PROCESS",
    title: "에어조형물의 구조와 제작 과정",
    description:
      "원단 선정부터 봉제, 송풍 구조, 설치 방식까지 에어조형물의 제작 과정을 알아봅니다.",
    thumbnail: "/imgs/column/inflatable-thumb.webp",
    publishedAt: "2026.11.10",
  },
  {
    slug: "sculpture-material-guide",
    category: "KNOWLEDGE",
    title: "조형물 제작, 어떤 소재를 선택해야 할까?",
    description:
      "제작 목적과 크기, 설치 환경에 따라 달라지는 조형물 소재 선택 기준을 소개합니다.",
    thumbnail: "/imgs/column/material-guide-thumb.webp",
    publishedAt: "2026.11.08",
  },
  {
    slug: "large-sculpture-production",
    category: "PROJECT",
    title: "대형 조형물 제작에서 고려해야 할 것들",
    description:
      "대형 조형물의 구조와 분할, 운송, 현장 설치까지 제작 과정에서 고려해야 할 요소를 정리합니다.",
    thumbnail: "/imgs/column/large-sculpture-thumb.webp",
    publishedAt: "2026.11.05",
  },
];
