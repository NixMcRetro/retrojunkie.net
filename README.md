# retrojunkie.net
Historical RetroJunkie landing page and redirection to McRetro.net.

This independent GitHub Pages site includes a sixty-second redirect, a cancellation control, a no-JavaScript refresh, a custom 404 page, the original Wayback Machine link and the previous landing page, preserved byte-for-byte from the supplied HTML. The welcome artwork uses two supplied 800 × 533 JPEG XL files: welcome1.jxl (watercolour) and welcome2.jxl (original photograph). Desktop hover and keyboard focus reveal the photograph; touchscreens alternate every five seconds with a 600 ms crossfade, matching Channel Chirp. Reduced-motion preferences disable automatic cycling. No alternative image formats are used. Upload both original JXL files to the repository root before merging. Expected Git blob hashes: welcome1.jxl 154fb21e641ef84125e8c62241db502d3663c208; welcome2.jxl a7313bacec594b3316cff111fa55ad215e92b1ed. The original archive capture is dated 5 February 2013; its contents have not been independently verified.

## Deployment
1. Verify retrojunkie.net under account Settings > Pages using the TXT record GitHub supplies.
2. In this repository, Settings > Pages, choose Deploy from a branch, main, / (root). Test the site.
3. Set retrojunkie.net as the custom domain in this repository only; GitHub will create CNAME for branch publishing.
4. Inspect existing RetroJunkie DNS and redirect rules. Configure the documented GitHub Pages DNS records as appropriate. Preserve unrelated records and do not change mcretro.net.
5. Once validation succeeds, enable Enforce HTTPS. Test apex, www, an old path, countdown, cancel and historical links.

See https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

No CNAME is included intentionally, pending domain verification. To adjust the delay, update the script, noscript refresh and initial status in index.html and 404.html.
