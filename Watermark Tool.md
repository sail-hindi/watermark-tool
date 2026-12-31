# Watermark Tool

## 1. Mukhtasar: yeh kya hai aur kis ke liye hai

Yeh ek chhoti si website hai jis par koi bhi apni video daal kar us par halka sa naam ya logo (watermark) laga sakta hai, aur video **usi resolution** mein wapas save kar sakta hai.

**Kis ke liye:**
- Video banane wale, jo client ko sample bhejte waqt video par naam lagana chahte hain
- Clients aur dost, jinhein sirf link bheja jaye aur woh apne mobile par khud laga lein
- Naat aur Islamic video pages, jo apni video par apna naam rakhna chahte hain

**Kaise chalta hai:** link kholein → video chunein → naam likhein → rang aur andaz chunein → "Watermark lagayein" → "Save karein".

Video kisi server par upload nahi hoti. Sara kaam usi phone ya computer ke andar hota hai, is liye kharcha koi nahi aur client ki video mehfooz rehti hai.

## 2. Is mein kya kya hai

| Cheez | Tafseel |
|---|---|
| Videos | Ek saath ek ya zyada, har video par alag naam ho sakta hai |
| Naam | Urdu ya English |
| Client ki setting | Naam, logo, font, rang, jagah aur waqt client ke naam se save, ek tap mein wapas |
| Font | 5 English, 3 Urdu, aur "Apna font" (TTF, OTF, WOFF2) |
| Logo | PNG ya JPG |
| Andaz | Darmiyan, Kona, Tirchha, Har jagah, Chalta hua |
| Rang | Safed, Kala, Sunehra, Laal, Sabz, Neela, Gulabi, aur "Apna rang" (koi bhi) |
| Gehrai | 5% se 90%, shuru mein 26% |
| Jagah | 9 tayyar jagahein, ya naam ko ungli se khench kar kahin bhi |
| Kab dikhe | Poori video, ya kuch der ke liye, ahista aane aur jane ke saath |
| Quality | "Behtareen" ya "Chhoti file", resolution dono mein asal jaisi |

## 3. Speed

| | Hadaf | Test ka nateeja |
|---|---|---|
| Doosri dafa aur us ke baad | 0.10 second | 0.09 se 0.15 second |
| Pehli dafa | 1 second se kam | taqreeban 0.3 second |

Test computer ke Chrome par hua, jis mein mobile jaisa net aur 4 guna dheema processor rakha gaya. Asli server ka faasla is mein shamil nahi. **Pehli dafa 0.10 second ka waada nahi kiya ja sakta**, kyun ke page ko internet se aana hota hai. Us ke baad page phone mein mehfooz ho jata hai aur wahin se khulta hai.

## 4. Kaun se browser mein khulega

| Kahan se link dabaya | Kya hoga |
|---|---|
| WhatsApp, Android | Phone ka apna browser, aam taur par Chrome |
| WhatsApp, iPhone | iPhone ka default browser, aam taur par **Safari** |
| Instagram / Facebook, Android | Page khud Chrome kholne ki koshish karta hai, saath button bhi hai |
| Instagram / Facebook, iPhone | "Safari mein kholein" ka button aata hai |

Website kisi ke phone ka default browser badal nahi sakti. iPhone par Safari hi sahi hai, wahan "Save Video" se video seedhi Photos mein jati hai. iPhone par iOS 16.4 ya naya chahiye.

## 5. Website par rakhna

1. netlify.com par free account bana kar login karein.
2. app.netlify.com/drop kholein aur zip wahan daal dein.
3. `netlify.app` wala link sab ko bhejein.

`index.html` ko WhatsApp par file bana kar na bhejein, woh sirf https link se chalta hai.

---

## 6. Prompt (AI ko dene ke liye)

Neeche ka poora hissa copy karein. Zip ki files bhi saath dein.

```text
You are working on "Watermark Tool", a static website that stamps a faint name or logo on videos inside the user's own browser. Read the attached files before changing anything. Keep everything that works, and change only what I ask for.

WHO IT IS FOR
Video creators who send samples to clients, and the clients themselves. Most open a link from WhatsApp on a phone (Android or iPhone) and are not technical. The interface is in Roman Urdu: short, plain words, large buttons.

USER FLOW
Open link > choose one or more videos > type a name (Urdu or English) or add a logo > choose style, colour, strength and size > "Watermark lagayein" > "Save karein".

HARD REQUIREMENTS
1. Resolution: the output must have exactly the same width, height and frame rate as the input (1080p, 2K, 4K, 60 fps). Never downscale quietly. If a device cannot encode that size, stop and say so. Read the finished file back and show its real resolution.
2. Quality: target bitrate = max(source x 1.6, width x height x fps x 0.12, 5 Mbps), capped at 90 Mbps. Copy the audio without re-encoding.
3. Rotation: a phone video stored sideways with a rotation flag must come out upright.
4. Privacy: no upload, no server, no account, no tracking.
5. Speed: the page must feel instant. Repeat visits: first paint about 0.10 s, served from a service worker. First visit: under 1 s on 4G. Keep index.html under 40 KB with inline CSS, load the video engine and sample video only after first paint, and make no request to another site.
6. Browser: detect the Instagram and Facebook in-app browsers. On Android, hand over to Chrome with an intent:// link and show a button as a fallback. On iPhone, show an "open in Safari" button. Never claim to change the default browser.
7. Saving: on iPhone use the share sheet (navigator.share with a File) so "Save Video" puts it in Photos. Elsewhere use a normal download.
8. Long videos: write to on-device storage (OPFS) when the estimated output is over 120 MB, and fall back to memory.

WATERMARK OPTIONS
- Styles: centre, corner, slanted, tiled, moving. Centre is the default.
- Position: 3x3 grid with a 4% margin, or drag. Timing: whole video, or start/end with fades.
- Every video and every client preset holds its own full look (object L). Settings are in localStorage (wm3), logos and own fonts in IndexedDB (wm).
- Colours: white, black, gold, red, green, blue, pink, plus a free colour picker. The soft shadow turns dark behind light colours and light behind dark ones.
- Strength 5-90% (default 26%), size, drag to place.
- Fonts: Inter, Poppins, Playfair, Bebas Neue, Pacifico for English; Noto Nastaliq Urdu, Gulzar, Noto Naskh Arabic for Urdu, right to left.
- Paint the mark once at full strength on its own canvas, then draw it with one opacity, so overlapping letters do not look darker.
- Remember names and settings in localStorage, and keep working if storage is blocked.

TECHNOLOGY
Plain HTML, CSS and JavaScript with no build step. Mediabunny 1.66.8 (MPL-2.0) with WebCodecs. H.264 MP4 output, HEVC only if H.264 cannot handle the size. Needs https.

FILES
index.html      page, styles and all logic
mediabunny.js   video engine, loaded after first paint
disk.js         writes long videos to storage on browsers that need a worker
_headers        security rules for Netlify (no request to any other site)
sw.js           service worker; raise the cache name (wm-v5) with every release
nast.woff2, inter700.woff2, grotesk.woff2, poppins.woff2, playfair.woff2, bebas.woff2,
pacifico.woff2, gulzar.woff2, naskh.woff2   fonts (licences in FONT-LICENSES.txt)
poster.jpg, sample.mp4   preview shown before a video is chosen

TEST BEFORE YOU SAY IT IS DONE
- 1080x1920 at 30 fps, 1440x2560, 2160x3840, and a rotated .mov at 60 fps: compare width, height and fps before and after.
- Compare picture quality with the source outside the watermark: SSIM 0.99 or higher.
- One video longer than 60 seconds, two videos at once with different names, and one Urdu name.
- 390 px wide screen with no sideways scrolling.
- First and second open times.
- Then a real Android phone (Chrome) and a real iPhone (Safari). Say clearly which of these you could not test.

MY REQUEST NOW:
[yahan likhein ke kya badalna ya add karna hai]
```

---

## 7. Ab tak ki jaanch

- 1080, 2K, 4K aur 60 fps: resolution aur fps bilkul wahi rahe
- Tasveer asal se 99% se zyada mili (1080, 2K, 4K)
- 60 second ki poori video theek bani
- **Baqi hai:** asli Android phone aur asli iPhone par test
