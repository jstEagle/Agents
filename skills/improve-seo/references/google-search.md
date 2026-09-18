# Google Search SEO Reference

Use these notes for Google Search, page indexing, metadata, structured data, and content-quality work.

## Official Source Links

- Google Search Central SEO docs: https://developers.google.com/search/docs
- SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google Search technical requirements: https://developers.google.com/search/docs/essentials/technical
- Creating helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Spam policies for Google web search: https://developers.google.com/search/docs/essentials/spam-policies
- robots.txt specification as Google interprets it: https://developers.google.com/search/reference/robots_txt
- Search Console robots.txt help: https://support.google.com/webmasters/answer/12818275
- Check if a URL or image is available to Google: https://support.google.com/webmasters/answer/12061956
- About Search Console: https://support.google.com/webmasters/answer/9128668
- Structured data gallery: https://developers.google.com/search/docs/appearance/structured-data/search-gallery
- Title links guidance: https://developers.google.com/search/docs/appearance/title-link
- Lazy-loaded content guidance: https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading
- Ecommerce SEO docs: https://developers.google.com/search/docs/specialty/ecommerce

## Practical Notes

- Google says SEO is about helping search engines understand content and helping users decide whether to visit.
- Eligibility basics: page must be public, crawlable, return HTTP 200, and contain indexable content.
- Blocking crawling with robots.txt is not the same as preventing indexing. Use `noindex` for pages that must not appear, and allow crawling so the directive can be seen.
- Google may use title element, H1, prominent headings, Open Graph title, anchor text, and inbound link text to generate title links.
- Descriptive URLs and topic directories help users and can help Google understand site structure, especially at larger URL counts.
- Structured data must match visible page content. Use it to clarify eligible content, not to invent claims.
- Helpful content should provide original information, complete descriptions, evidence, expertise, and a satisfying answer. It should not be created mainly to manipulate rankings.
- Avoid scaled content abuse, doorway pages, hidden text/link abuse, cloaking, expired-domain abuse, scraped pages, and mass AI pages that add little value.
- JavaScript/lazy content must be visible in rendered HTML without requiring user-only interactions. Infinite scroll needs stable paginated URLs and links.

## Audit Checklist

- Crawl/index: status code, robots, meta robots, X-Robots-Tag, canonical, redirects, sitemap.
- Rendered page: visible text, headings, links, images, alt text, schema, hydrated content.
- Metadata: unique title, meta description, canonical, social title/description/image.
- Content: intent match, completeness, trust, first-hand details, internal links, freshness where real.
- Architecture: nav, breadcrumbs, hubs, orphan pages, duplicate/near-duplicate pages.
- Rich results: schema type, required properties, visible-content match, Rich Results Test.
- Measurement: Search Console property, sitemap submission, URL inspection, query/page performance.
