import ProgressiveImage from "~/components/global/ProgressiveImage";

import type { PortfolioDetailProps } from "../types";

function HeroImage({ portfolio }: PortfolioDetailProps) {
  return (
    <section className="py-12">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-zinc-800 bg-zinc-900">
        <ProgressiveImage
          src={portfolio.thumb}
          blurSrc={portfolio.blurThumb}
          alt={`위브먼트 ${portfolio.title} 대표 완성 이미지`}
          isPriority
        />
      </div>
    </section>
  );
}

function ProjectStory({ portfolio }: PortfolioDetailProps) {
  const hasChallenge = Boolean(portfolio.challenge);
  const hasSolution = Boolean(portfolio.solution);

  return (
    <section className="max-w-4xl space-y-20 border-b border-zinc-800 py-16">
      <div className="space-y-4">
        <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-500">
          01. Overview
        </h2>

        <p className="whitespace-pre-line break-keep text-xl font-light leading-relaxed text-zinc-300 md:text-2xl">
          {portfolio.description}
        </p>
      </div>

      {(hasChallenge || hasSolution) && (
        <div className="grid grid-cols-1 gap-12 pt-8 md:grid-cols-2">
          {hasChallenge && (
            <div className="space-y-4 rounded-sm border border-zinc-900 bg-zinc-950 p-8">
              <h3 className="text-xs font-mono uppercase tracking-widest text-red-400">
                Challenge
              </h3>

              <p className="break-keep text-base font-light leading-relaxed text-zinc-400">
                {portfolio.challenge}
              </p>
            </div>
          )}

          {hasSolution && (
            <div className="space-y-4 rounded-sm border border-zinc-900 bg-zinc-950 p-8">
              <h3 className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                Solution
              </h3>

              <p className="break-keep text-base font-light leading-relaxed text-zinc-400">
                {portfolio.solution}
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default function ProjectContent({ portfolio }: PortfolioDetailProps) {
  return (
    <>
      <HeroImage portfolio={portfolio} />
      <ProjectStory portfolio={portfolio} />
    </>
  );
}
