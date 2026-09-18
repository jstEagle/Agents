# AI Discoverability Reference

Use this before changing crawler policies, robots.txt, AI search visibility, or `llms.txt`.

## Official Source Links

- Google AI features and your website: https://developers.google.com/search/docs/appearance/ai-features
- Google Search technical requirements: https://developers.google.com/search/docs/essentials/technical
- Google robots.txt reference: https://developers.google.com/search/reference/robots_txt
- Google-Extended overview: https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers#google-extended
- OpenAI Publishers and Developers FAQ: https://help.openai.com/en/articles/12627856-publishers-and-developers-faq
- OpenAI advertiser guidance for web crawlers: https://help.openai.com/id-id/articles/20001243-advertiser-guidance-for-allowing-openai-web-crawlers
- OpenAI search bot IP list: https://openai.com/searchbot.json
- Bing Webmaster Guidelines: https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a
- Perplexity robots.txt help: https://www.perplexity.ai/help-center/articles/10354969
- llms.txt proposal: https://llmstxt.org/

## Current Guidance

- Google says AI Overviews and AI Mode use normal Search eligibility. There are no additional technical requirements, no special AI text files, and no special schema.org markup required.
- A page must be indexed and eligible to show with a snippet to appear as a supporting link in Google AI features.
- Googlebot access controls govern Google Search AI features. `Google-Extended` is for controlling some other Google AI training/grounding uses, not normal Search inclusion.
- OpenAI says public sites can appear in ChatGPT search. To improve discoverability for summaries/snippets/citations, do not block `OAI-SearchBot`.
- OpenAI distinguishes search from training. Use `GPTBot` controls when the site owner wants to opt out of training use; do not confuse it with `OAI-SearchBot` search visibility.
- If the goal is "do not appear", use `noindex` and allow the crawler to see it. Robots blocking alone can prevent crawlers from seeing page-level directives.
- Bot access can be blocked outside robots.txt by CDN, WAF, firewall, Vercel/Netlify middleware, auth, rate limits, geo blocks, bad bot protection, or missing IP allowlists.
- `llms.txt` is an optional proposal, not a broadly confirmed ranking or inclusion requirement. It can be useful as a concise map for agents, but HTML, sitemap, schema, and normal crawlability matter more.

## Recommended Robots Policy Pattern

Default for discoverability-focused public sites:

```txt
User-agent: *
Allow: /

Sitemap: https://example.com/sitemap.xml
```

Optionally allow search/citation crawlers explicitly if the site has stricter groups:

```txt
User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /
```

Only disallow training crawlers when the owner wants to prevent training use:

```txt
User-agent: GPTBot
Disallow: /

User-agent: Google-Extended
Disallow: /
```

Validate the exact crawler names and current provider docs before shipping crawler-specific policy.

## AI-Friendly Content Checklist

- Public canonical URL with a stable title and descriptive H1.
- Clear short answer near the top for important questions.
- Detailed sections with factual support, examples, screenshots, data, and limitations.
- Semantic HTML headings, lists, tables, captions, and links.
- Accessible interactive elements with ARIA labels where needed.
- Visible author/company/trust context and sources for factual claims.
- Internal links that connect product, docs, blog, comparison, and support pages.
- Structured data that matches visible content where supported.
- Analytics that can isolate AI referrals, such as `utm_source=chatgpt.com` when present.
