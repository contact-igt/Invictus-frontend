import { careerRoles } from "@/config/careerRoles";

const SITE_ORIGIN = "https://www.invictusglobaltech.com";

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export default function sitemap(req, res) {
  const staticPaths = [
    "/",
    "/services",
    "/clients",
    "/global",
    "/about",
    "/contact",
    "/careers",
    "/privacy-policy",
    "/terms-and-conditions",
    "/whatsnexus",
    "/blueray",
  ];
  const careerPaths = Object.values(careerRoles).map((role) => `/careers/${role.slug}`);
  const urls = [...new Set([...staticPaths, ...careerPaths])];
  const entries = urls
    .map((path) => `  <url><loc>${escapeXml(`${SITE_ORIGIN}${path}`)}</loc></url>`)
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=3600");
  res.status(200).send(body);
}
