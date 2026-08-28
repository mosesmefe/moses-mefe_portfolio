# Dr. Moses Mefe - Academic & Research Portfolio

This is the official personal and academic portfolio website for **Dr. Moses Mefe (Ph.D.)**, Lecturer and Researcher in the **Department of Geomatics, Ahmadu Bello University (ABU), Zaria, Nigeria**.

---

## 🌟 Key Features

1. **Interactive GNSS & Space Weather Simulation**:
   - Live Canvas simulation modeling Earth, the ionospheric F2 plasma layer, and multi-constellation satellites (GPS, Galileo, GLONASS, BeiDou).
   - Real-time **Quiet vs. Solar Storm (CME)** disturbance toggle, simulating ionospheric scintillation ($S_4$) and Total Electron Content (TEC) fluctuations at the ABU Zaria GNSS Station (`ABUZ`).

2. **Scholarly Publications Repository**:
   - Searchable and categorized directory of peer-reviewed articles (published in *Physics of Plasmas*, *IEEE Transactions on Plasma Science*, *Indian Journal of Physics*, *Astrophysics and Space Science*, etc.).
   - Instant BibTeX citation viewer and copy-to-clipboard functionality.

3. **Academic Pillars & Departmental Leadership**:
   - Detailed breakdown of research thrusts: Space Weather & Ionosphere, Machine Learning in Geodesy (Bi-LSTM, RF), Precise Point Positioning (PPP), and Satellite Radio Occultation.
   - Dedicated spotlight on the **Modern GNSS Laboratory & Core Facility Proposal** at ABU Zaria.

4. **Modern, Responsive Design**:
   - Dark & Light mode toggle with persistent state.
   - Built with Tailwind CSS, Space Grotesk, Inter, and JetBrains Mono fonts.
   - Print stylesheet ready for exporting a concise CV/Profile summary.
   - Schema.org `Person` JSON-LD for rich academic search engine indexing.

---

## 📁 Project Structure

```
.
├── index.html        # Main single-page portfolio document
├── css/
│   └── styles.css    # Custom styles, animations, glassmorphism & print rules
├── js/
│   ├── app.js        # Publications filter, search, BibTeX generator & theme engine
│   └── orbit-sim.js  # Interactive GNSS satellite & ionosphere canvas simulator
└── README.md         # Documentation & deployment guide
```

---

## 🚀 How to Run Locally

You can run this website instantly using any local static file server:

### Option 1: Python HTTP Server (Built-in)
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your web browser.

### Option 2: Node `npx serve`
```bash
npx serve .
```

### Option 3: Direct File
Simply open `index.html` directly in Google Chrome, Edge, Safari, or Firefox.

---

## 🌐 Free Deployment Options

- **GitHub Pages**: Push this repository to GitHub and enable Pages in `Settings -> Pages`.
- **Vercel**: Run `vercel` or connect the Git repository on Vercel.
- **Netlify**: Drag and drop the folder into the Netlify dashboard.
# moses-mefe_portfolio
# moses-mefe_portfolio
