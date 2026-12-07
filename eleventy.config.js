import markdownIt from "markdown-it";

const md = markdownIt({ html: false, linkify: true, typographer: true });

export default function (eleventyConfig) {
  // Static files copied as-is
  eleventyConfig.addPassthroughCopy("styles.css");
  eleventyConfig.addPassthroughCopy("site.js");
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("admin");
  eleventyConfig.addPassthroughCopy(".nojekyll");

  // County / area guides edited through the CMS (content/areas/*.md)
  eleventyConfig.addCollection("areas", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("content/areas/*.md")
      .filter((page) => !page.data.draft)
      .sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99))
  );

  // "(916) 555-0100" -> "+19165550100" for tel: links
  eleventyConfig.addFilter("telHref", (phone) => {
    const digits = String(phone || "").replace(/\D/g, "");
    return digits.length === 10 ? `+1${digits}` : `+${digits}`;
  });

  // Resolve against site.url, keeping any sub-path (e.g. https://user.github.io/Repo/ + /about/)
  eleventyConfig.addFilter("absoluteUrl", (path, base) =>
    new URL(String(path).replace(/^\/+/, ""), base.endsWith("/") ? base : `${base}/`).href
  );

  // CMS text helpers. Page copy lives in _data/*.json so editors can change it at /admin/.
  const escapeHtml = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  // Plain text with line breaks kept: "Line one\nLine two" -> "Line one<br>Line two"
  eleventyConfig.addFilter("br", (text) => escapeHtml(text).replace(/\r?\n/g, "<br>"));
  // Same, but the break only shows on phones (wide screens keep one line)
  eleventyConfig.addFilter("brMobile", (text) => escapeHtml(text).replace(/\r?\n/g, '<br class="mobile-break"> '));
  // Line breaks removed, for <title> and meta tags
  eleventyConfig.addFilter("oneLine", (text) => String(text ?? "").replace(/\s*\r?\n\s*/g, " ").trim());
  // Markdown fields from the CMS (raw HTML is not allowed)
  eleventyConfig.addFilter("md", (text) => (text ? md.render(String(text)) : ""));

  // Flagged placeholder for content awaiting confirmation (MVP scaffolding).
  // Usage: {% pending "Brokerage" %}Affiliation to be confirmed.{% endpending %}
  // Hidden site-wide when site.showPendingNotes is false.
  eleventyConfig.addPairedShortcode("pending", function (content, label = "Pending") {
    const site = this.ctx?.site ?? this.ctx?.environments?.site;
    if (site && site.showPendingNotes === false) return "";
    return `<aside class="pending-note" role="note"><span class="pending-label">${label}</span><span class="pending-text">${content.trim()}</span></aside>`;
  });

  return {
    dir: {
      input: ".",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    templateFormats: ["njk", "md"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
}
