// Shared settings for county / area guide pages.
// Drafts are not written to the site at all (and so stay out of the sitemap).
export default {
  layout: "layouts/area.njk",
  eleventyComputed: {
    permalink: (data) => (data.draft ? false : `/region/${data.page.fileSlug}/`),
    eleventyExcludeFromCollections: (data) => Boolean(data.draft)
  }
};
