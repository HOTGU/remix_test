import { Link } from "react-router";

import type { PortfolioDetailProps } from "../types";

export default function ProjectFooter({ portfolio }: PortfolioDetailProps) {
  return (
    <section className="flex flex-col items-start justify-between gap-8 border-t border-zinc-800 py-20 md:flex-row md:items-center">
      <div className="flex flex-wrap gap-2">
        {portfolio.category.map((category) => (
          <span
            key={category}
            className="rounded-sm border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-mono text-zinc-500"
          >
            #{category}
          </span>
        ))}
      </div>

      <Link
        to="/contact"
        className="group relative inline-flex items-center gap-3 bg-white px-8 py-5 font-medium text-black transition duration-300 hover:bg-zinc-200"
      >
        <span>이와 유사한 조형물 견적 문의하기</span>

        <span className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </Link>
    </section>
  );
}
