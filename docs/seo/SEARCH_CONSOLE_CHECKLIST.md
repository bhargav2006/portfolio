# Google Search Console & Bing Webmaster Tools Checklist

This guide provides step-by-step verification, configuration, and monitoring procedures for **Katakam Bhargav** to ensure fast indexing, rich snippet rendering, and rank tracking across search engines.

---

## 1. Google Search Console (GSC) Setup

### Step 1: Property Type Selection
1. Open [Google Search Console](https://search.google.com/search-console).
2. Click **Add Property** in the property dropdown.
3. Under **Property Type**, choose **URL prefix** (DO NOT choose "Domain", as DNS verification is reserved for root custom domains):
   ```text
   https://bhargav2006.github.io/portfolio/
   ```
   > **Note:** Ensure you include `https://`, `portfolio`, and the **trailing slash `/`**.

### Step 2: Ownership Verification
Your site already includes your personal Google verification token inside `<head>` of `index.html`:
```html
<meta name="google-site-verification" content="idt5DNYCF0M9eD0mhk5FIcdu_sWWr55oUvGfryec9ZQ" />
```
1. Select **HTML tag** as your verification method.
2. Click **Verify**.
3. Google will scan the live HTML and display a green success banner: *"Ownership verified"*.

### Step 3: Submitting the XML Sitemap
1. In the left navigation menu, navigate to **Indexing** > **Sitemaps**.
2. Under **Add a new sitemap**, enter:
   ```text
   sitemap.xml
   ```
   (Full URL evaluated: `https://bhargav2006.github.io/portfolio/sitemap.xml`).
3. Click **Submit**.
4. Confirm the status changes to **Success** and shows `2` discovered URLs (the homepage and resume PDF).

### Step 4: URL Inspection & Priority Indexing Request
1. Click the search bar at the very top of GSC (**Inspect any URL in "https://bhargav2006.github.io/portfolio/"**).
2. Enter:
   ```text
   https://bhargav2006.github.io/portfolio/
   ```
3. Press **Enter** to fetch live data from Google's index.
4. Click **Test Live URL** to ensure Googlebot successfully parses the updated `<title>`, `<meta name="description">`, and JSON-LD schema.
5. Click **Request Indexing**. Googlebot will queue the page for priority re-crawling.

---

## 2. Structured Data & Rich Results Testing

Verify that Google recognized the Schema.org `@graph` markup:
1. Visit the [Google Rich Results Test](https://search.google.com/test/rich-results).
2. Enter `https://bhargav2006.github.io/portfolio/`.
3. Check for the green checkmark:
   - **ProfilePage / Person** detected.
   - **WebSite / BreadcrumbList** detected.
   - **ItemList / SoftwareSourceCode** detected.
4. Confirm 0 errors and 0 critical warnings.

---

## 3. Bing Webmaster Tools Setup

Bing powers Microsoft Copilot and Yahoo Search. Setting up Bing ensures full search coverage:
1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters/).
2. Sign in with your Microsoft or Google account.
3. Select **Import from Google Search Console**.
4. Authorize Bing to sync your verified GSC property `https://bhargav2006.github.io/portfolio/`.
5. Bing will automatically import the verification, sitemap, and crawling settings with zero manual code changes required.

---

## 4. Ongoing SEO Monitoring Schedule

### Week 1 (Post-Deployment):
- [ ] Check GSC **Pages** report: Ensure `https://bhargav2006.github.io/portfolio/` is listed under **Indexed**.
- [ ] Verify that non-canonical variations (`/portfolio` and `/portfolio/index.html`) are categorized under *"Page with redirect"* and *"Duplicate without user-selected canonical"*, confirming that link equity has consolidated to the canonical homepage.
- [ ] Verify that `sitemap.xml` shows status **Success**.

### Month 1:
- [ ] Review GSC **Performance** report:
  - Check queries containing *"Katakam Bhargav"*, *"Katakam Bhargav portfolio"*, *"mini-Trello"*.
  - Track impressions and click-through rates (CTR).
- [ ] Check external backlink indexing:
  - Ensure links from GitHub profile (`github.com/bhargav2006`), LinkedIn profile, and live Vercel deployments point to the canonical URL `https://bhargav2006.github.io/portfolio/`.

### AI Engine Citation Testing:
- [ ] Test on **Perplexity.ai**: *"Who is Katakam Bhargav and what projects has he built?"*
- [ ] Test on **ChatGPT Search**: *"Katakam Bhargav developer portfolio"*
- [ ] Confirm citations reference `https://bhargav2006.github.io/portfolio/` and cite `mini-Trello` and `Personal Budget Tracker`.

