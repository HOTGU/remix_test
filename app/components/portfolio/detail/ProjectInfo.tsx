import type { PortfolioDetailProps } from "../types";

interface InfoItemProps {
  label: string;
  value?: string | null;
  mono?: boolean;
}

function InfoItem({ label, value, mono = false }: InfoItemProps) {
  return (
    <div>
      <div className="mb-2 text-xs font-mono uppercase text-zinc-500">
        {label}
      </div>

      <div
        className={`text-lg font-medium text-zinc-200 ${
          mono ? "font-mono" : ""
        }`}
      >
        {value || "-"}
      </div>
    </div>
  );
}

export default function ProjectInfo({ portfolio }: PortfolioDetailProps) {
  return (
    <section className="grid grid-cols-1 gap-8 border-b border-zinc-800 py-16 text-sm md:grid-cols-4">
      <InfoItem label="Client" value={portfolio.clientCompany} />

      <InfoItem label="Material" value={portfolio.material.join(", ")} />

      <InfoItem label="Dimensions" value={portfolio.size} mono />

      <InfoItem label="Location" value={portfolio.location} />
    </section>
  );
}
