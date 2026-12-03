import { useEffect } from "react";
import ProgressiveImage from "~/components/global/ProgressiveImage";

import type { ImageItem, PortfolioDetailProps } from "../types";

interface Props extends PortfolioDetailProps {
  onImageClick: (image: ImageItem) => void;
}

interface LightboxProps {
  image: ImageItem;
  onClose: () => void;
}

function ImageLightbox({ image, onClose }: LightboxProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md md:p-10"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center justify-center space-y-4"
        role="dialog"
        aria-modal="true"
        aria-label="이미지 확대 보기"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="이미지 닫기"
          className="absolute -top-10 right-0 rounded-sm border border-zinc-800 bg-zinc-900 px-3 py-1 font-mono text-sm text-zinc-400 hover:text-white"
        >
          CLOSE ✕
        </button>

        <div className="flex max-h-[80vh] w-full items-center justify-center overflow-hidden rounded-sm border border-zinc-800 bg-zinc-950">
          <img
            src={image.src}
            alt={image.caption || "위브먼트 포트폴리오 확대 이미지"}
            className="max-h-[80vh] w-auto object-contain"
          />
        </div>

        {image.caption && (
          <p className="rounded-sm border border-zinc-800 bg-zinc-900 px-4 py-2 text-center text-sm font-mono text-zinc-300">
            {image.caption}
          </p>
        )}
      </div>
    </div>
  );
}

export default function ProjectGallery({ portfolio, onImageClick }: Props) {
  const captions = portfolio.imageCaptions ?? [];

  return (
    <section className="space-y-8 border-b border-zinc-800 py-20">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="space-y-2">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            02. Fabrication Gallery
          </h2>

          <p className="text-2xl font-light text-white">
            제작 공정 및 현장 상세 ({portfolio.images.length})
          </p>
        </div>

        <p className="text-xs font-mono text-zinc-500">
          * 이미지를 클릭하면 크게 보실 수 있습니다.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {portfolio.images.map((image, index) => {
          const caption = captions[index] ?? "";

          return (
            <figure
              key={`${image}-${index}`}
              className="group overflow-hidden rounded-sm border border-zinc-800 bg-zinc-900 transition-colors duration-300 hover:border-zinc-500"
            >
              <button
                type="button"
                onClick={() => onImageClick({ src: image, caption })}
                aria-label={`${caption || `공정 이미지 ${index + 1}`} 확대 보기`}
                className="block w-full cursor-pointer text-left"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <ProgressiveImage
                    src={image}
                    blurSrc={image}
                    alt={
                      caption ||
                      `위브먼트 ${portfolio.title} 공정 이미지 ${index + 1}`
                    }
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="rounded-full border border-zinc-700 bg-black/70 px-3 py-1.5 text-xs font-mono text-white">
                      🔍 확대보기
                    </span>
                  </div>
                </div>

                {caption && (
                  <figcaption className="truncate border-t border-zinc-900 bg-zinc-950 p-3 text-xs font-mono text-zinc-400">
                    {caption}
                  </figcaption>
                )}
              </button>
            </figure>
          );
        })}
      </div>
    </section>
  );
}

export { ImageLightbox };
