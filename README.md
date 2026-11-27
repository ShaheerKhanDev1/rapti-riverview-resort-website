<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0B3D2E,50:1F6F4A,100:C9A15B&height=200&section=header&text=Rapti%20Riverview&fontSize=60&fontColor=ffffff&fontAlignY=36&desc=Jungle%20Resort%20%26%20Safari%20Website%20%E2%80%94%20Chitwan%2C%20Nepal&descAlignY=58&descSize=18&animation=fadeIn" alt="Rapti Riverview banner" width="100%" />

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=1000&color=1F6F4A&center=true&vCenter=true&width=620&lines=Where+the+jungle+meets+the+river;Rooms+%E2%80%A2+Safari+%E2%80%A2+Gallery+%E2%80%A2+Contact;WhatsApp+booking+inquiries;Responsive+%26+accessible" alt="Typing SVG" />

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/WhatsApp-Booking-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp" />
  <img src="https://img.shields.io/badge/Google_Fonts-4285F4?style=for-the-badge&logo=googlefonts&logoColor=white" alt="Google Fonts" />
</p>
<p>
  <img src="https://img.shields.io/badge/Static_Site-No_Backend-0B3D2E?style=for-the-badge" alt="Static" />
  <img src="https://img.shields.io/badge/Responsive-Mobile_First-C9A15B?style=for-the-badge" alt="Responsive" />
</p>

</div>

---

## ✨ Overview

**Rapti Riverview Jungle Resort** is a responsive, five-page **resort and safari website** for a jungle resort in Sauraha, Chitwan (Nepal). Built with pure **HTML5, CSS3 and vanilla JavaScript**, it showcases rooms, safari packages and a filterable gallery, and turns every room or safari into a **pre-filled WhatsApp booking inquiry** — no backend, database or paid hosting required.

## 📸 Screenshots

| Home | Rooms & Tariff |
|:---:|:---:|
| <img src="docs/screenshots/home.png" alt="Home" /> | <img src="docs/screenshots/rooms.png" alt="Rooms" /> |
| **Safari & Activities** | **Gallery** |
| <img src="docs/screenshots/safari.png" alt="Safari" /> | <img src="docs/screenshots/gallery.png" alt="Gallery" /> |
| **Contact & Booking** | **Mobile** |
| <img src="docs/screenshots/contact.png" alt="Contact" /> | <img src="docs/screenshots/home-mobile.png" alt="Mobile" width="200" /> |

## 🚀 Features

- 🏡 **5 pages** — Home, Rooms, Safari, Gallery, Contact
- 🛏️ Room categories with facilities and **NPR / USD** prices
- 🐘 Safari packages with itineraries, durations and prices
- 💬 **Room- and package-specific WhatsApp inquiry** links + floating WhatsApp button
- 📝 Validated booking inquiry form that composes a WhatsApp message
- 🖼️ Gallery with category filters and a **keyboard-accessible lightbox**
- 📱 Mobile navigation, responsive layouts and smooth CSS animations
- ♿ Accessibility: skip link, semantic HTML, focus states
- ⚡ Lazy-loaded images and cache headers (`_headers`) for fast loading

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 (semantic) |
| Styling | CSS3 (custom design system, Flexbox, Grid, animations) |
| Scripts | Vanilla JavaScript (navigation, booking links, form validation, gallery) |
| Fonts | Google Fonts |
| Hosting | Any static host — Netlify, Cloudflare Pages, GitHub Pages |

## 📁 Folder Structure

```text
rapti-riverview/
├── index.html          # Home
├── rooms.html          # Rooms and tariffs
├── safari.html         # Safari packages
├── gallery.html        # Filterable gallery + lightbox
├── contact.html        # Booking inquiry form & contact
├── _headers            # cache headers for static hosting
├── assets/
│   ├── css/style.css   # full responsive style system
│   ├── js/main.js      # navigation & shared interactions
│   ├── js/booking.js   # WhatsApp links & validated inquiry form
│   ├── js/gallery.js   # filters & lightbox
│   └── images/         # favicon
└── docs/               # handover guide, test report, notes, screenshots
```

## ⚙️ Run Locally

No build step needed.

```bash
git clone https://github.com/ShaheerKhanDev1/rapti-riverview-resort-website.git
cd rapti-riverview-resort-website
python -m http.server 8000
```

Open **http://localhost:8000/** — or use VS Code **Live Server**, or simply place the folder in XAMPP `htdocs` and visit `http://localhost/rapti-riverview-resort-website/`.

📖 Full customization & deployment guide: [`docs/COMPLETE-GUIDE.md`](docs/COMPLETE-GUIDE.md) · Test report: [`docs/TEST-REPORT.md`](docs/TEST-REPORT.md)

## 📝 Notes

- WhatsApp inquiries require the guest to press **Send** — they are inquiries, not confirmed reservations.
- Photos are illustrative (Unsplash / Wikimedia Commons), not images of the actual property.
- No secrets, API keys or customer data are stored in the client-side code.

## 👨‍💻 Author

<div align="center">

**Muhammad Shaheer Khan** — Full Stack Web Developer · *Web Solutions by Shaheer*

<a href="https://www.websolutionsbyshaheer.com"><img src="https://img.shields.io/badge/Website-websolutionsbyshaheer.com-8B5CF6?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Website" /></a>
<a href="https://www.linkedin.com/in/muhammad-shaheer-khan-6a5155447"><img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
<a href="mailto:shaheerrcodes@gmail.com"><img src="https://img.shields.io/badge/Email-shaheerrcodes@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
<a href="https://github.com/ShaheerKhanDev1"><img src="https://img.shields.io/badge/GitHub-ShaheerKhanDev1-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>

⭐ If you like this project, give it a star!

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:C9A15B,50:1F6F4A,100:0B3D2E&height=110&section=footer" width="100%" alt="footer" />

</div>
