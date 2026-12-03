import type { Portfolio } from "~/schemas/portfolio.server";

export type PortfolioDetail = Omit<
  Portfolio,
  "_id" | "createdAt" | "updatedAt"
> & {
  _id: string;
  createdAt?: string;
  updatedAt?: string;
};

export interface PortfolioDetailProps {
  portfolio: PortfolioDetail;
}

export interface ImageItem {
  src: string;
  caption: string;
}
