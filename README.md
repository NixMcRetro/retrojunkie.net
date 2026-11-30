# 🕹️ RetroJunkie.net

**Same junk. New home.** ✨

> Join us. 199X is calling.

RetroJunkie.net may have packed up its soldering iron and moved to [McRetro.net](https://mcretro.net/), but a little corner of the old internet lives on here. Grab a floppy disk, fire up the CRT and enjoy the nostalgia. 💾

## 🕰️ Back to the future

- 🌐 [Visit McRetro.net](https://mcretro.net/). The retro computing adventures continue!

## 🎨 A little JPEG XL magic

Two images, one little trip down memory lane.

| Artwork | File |
| --- | --- |
| 🖌️ Watercolour | `welcome1.jxl` |
| 📸 Original photograph | `welcome2.jxl` |

Both are 800 × 533 pixels, served exclusively as JPEG XL. No fallback formats, no unnecessary image-animation JavaScript. The square 1px border and 1px padding match McRetro.net's homepage. Headings use the same locally hosted Montserrat Bold font, with its Open Font License included.

- 🖱️ **Desktop:** hover over the artwork to reveal the photograph; move away to bring back the watercolour.
- 📱 **Mobile:** the images alternate every five seconds with a 600 ms crossfade, just like [Channel Chirp](https://channelchirp.com/).
- ⌨️ **Accessibility:** keyboard focus reveals the photograph; reduced-motion preferences disable automatic cycling.
- ⏳ **Next stop, McRetro:** a 60-second redirect with a countdown, cancellation control and a no-JavaScript refresh.
- 🛸 **Lost in cyberspace?** A custom 404 page helps old links find their way home.

## 🧰 What's in the box?

| File | Purpose |
| --- | --- |
| `index.html` | The new landing page |
| `404.html` | A friendly rescue for obsolete URLs |
| `welcome1.jxl` / `welcome2.jxl` | The welcome artwork |
| `.nojekyll` | Static GitHub Pages publishing |

## 🚀 Launch sequence

1. Verify `retrojunkie.net` in account **Settings → Pages** using the TXT record GitHub supplies.
2. In this repository, open **Settings → Pages** and select **Deploy from a branch**, `main`, `/ (root)`. Test the site.
3. Set `retrojunkie.net` as the custom domain in this repository only; GitHub will create the CNAME file for branch publishing.
4. Check the existing RetroJunkie DNS records and redirect rules. Configure the [GitHub Pages DNS records](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) as appropriate, preserving unrelated records and leaving McRetro.net untouched.
5. Once validation succeeds, enable **Enforce HTTPS**. Test the apex and www domains, an old URL, countdown, cancellation and image transitions.

The CNAME file assigns the custom domain to this repository. To change the redirect delay, update the script, noscript refresh and initial status in both HTML pages.

<details>
<summary>🔍 JPEG XL preservation checks</summary>

Original image Git blob hashes (both verified against the uploaded repository files):

- `welcome1.jxl`: `154fb21e641ef84125e8c62241db502d3663c208`
- `welcome2.jxl`: `a7313bacec594b3316cff111fa55ad215e92b1ed`

</details>

---

Made for the love of old technology, questionable capacitors and the internet of yesteryear. ❤️
