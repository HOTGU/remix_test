import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),

  route("contact", "routes/contact.tsx"),

  route("portfolio", "routes/portfolio.tsx"),
  route("portfolio/:slugOrId", "routes/portfolio.$slugOrId.tsx"),

  route("column", "routes/column.tsx"),
  route("column/:slug", "routes/column.$slug.tsx"),
] satisfies RouteConfig;
