import { useCallback, useState } from "react";

import Container from "~/components/global/Container";
import PaddingSection from "~/components/global/PaddingSection";

import ProjectHeader from "~/components/portfolio/detail/ProjectHeader";
import ProjectInfo from "~/components/portfolio/detail/ProjectInfo";
import ProjectContent from "~/components/portfolio/detail/ProjectContent";
import ProjectGallery, {
  ImageLightbox,
} from "~/components/portfolio/detail/ProjectGallery";
import ProjectFooter from "~/components/portfolio/detail/ProjectFooter";

import type {
  ImageItem,
  PortfolioDetailProps,
} from "~/components/portfolio/types";

export default function PortfolioDetailView({
  portfolio,
}: PortfolioDetailProps) {
  const [activeImage, setActiveImage] = useState<ImageItem | null>(null);

  const closeLightbox = useCallback(() => {
    setActiveImage(null);
  }, []);

  return (
    <main className="min-h-screen bg-black font-sans antialiased text-slate-100 selection:bg-white selection:text-black">
      <PaddingSection size="lg" />

      <Container>
        <div className="mb-8">
          <a
            href="/portfolio"
            className="flex items-center gap-2 text-sm font-light text-zinc-400 transition-colors duration-200 hover:text-white"
          >
            <span>←</span>
            포트폴리오 목록으로 돌아가기
          </a>
        </div>

        <ProjectHeader portfolio={portfolio} />

        <ProjectInfo portfolio={portfolio} />

        <ProjectContent portfolio={portfolio} />

        <ProjectGallery portfolio={portfolio} onImageClick={setActiveImage} />

        <ProjectFooter portfolio={portfolio} />
      </Container>

      <PaddingSection size="lg" />

      {activeImage && (
        <ImageLightbox image={activeImage} onClose={closeLightbox} />
      )}
    </main>
  );
}
