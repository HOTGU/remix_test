import type { PortfolioDetailProps } from "../types";

export default function ProjectHeader({ portfolio }: PortfolioDetailProps) {
  return (
    <header className="space-y-6 border-b border-zinc-800 pb-16">
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-mono text-zinc-300">
          {portfolio.category.join(", ")}
        </span>

        {portfolio.projectDate && (
          <span className="text-xs font-mono text-zinc-500">
            {portfolio.projectDate}
          </span>
        )}
      </div>

      <h1 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
        {portfolio.title}
      </h1>

      {portfolio.subtitle && (
        <p className="break-keep text-xl font-extralight text-zinc-400 md:text-2xl">
          {portfolio.subtitle}
        </p>
      )}
    </header>
  );
}
