# Sahil Gore | Cinematic Portfolio Experience

An awards-standard, interactive digital film experience designed for **Sahil Gore**, professional Video Editor, DOP, Videographer, and Creative Storyteller. 

Built from the ground up as a modern alternative to traditional portfolios, this experience wraps Sahil's real nature, landscape, and poetry work into a premium, interactive viewport layout.

---

## 🎨 Design System: Light Slate & Golden-Hour Sand

The visual brand draws direct inspiration from sunlit desert landscapes and the warm, natural lighting of golden-hour cinematography:
- **Primary Canvas (`#faf9f6`)**: Warm Alabaster / Off-White representing clean gallery projection mattes.
- **Secondary Layers (`#f2f1ec`, `#e8e6df`)**: Soft Warm Greys and Sandy Slates for subtle depth.
- **Typography (`#181a1f`)**: High-contrast Slate Black headers (`Cinzel` serif) and modern body sans (`Montserrat`) with soft shadows on sky/sunset background imagery.
- **Accents (`#e2b13c`, `#d97706`)**: Anamorphic Golden-Yellow and Sunset Orange for active highlights and viewfinder data ticks.

---

## 🎬 Core Features

### 1. Viewfinder Hero Reel
- Fullscreen camera viewfinder overlay with glowing corner safe-area brackets and central exposure lines.
- Loops your cinematic mountain god rays reel (`vid_6861.mov`) in high quality.
- Displays dynamic, scroll-mapped camera metadata including a simulated **focal length indicator** (scaling from `16mm` to `85mm` as the visitor scrolls).
- Seamless audio panel streaming a smooth, emotional background acoustic track.

### 2. Directorial Pillars
- A split-layout presenting Sahil's visual philosophy: *"Light dictates the mood. Motion shapes the story."*
- Interactive hover cards linked to a live proxy viewport that instantly plays matching cuts (Anamorphic Light, Rhythmic Cuts, Color Harmony).

### 3. Film Roll (Selected Experience)
- An natively smooth, swipe-enabled horizonal filmstrip track with classic celluloid punch-hole perforation markers.
- Features customized project cards (including your mountain lyrics reel **"Dil Aakhir Tu Kyun"**) detailing your role, iPhone 17 Pro camera models, and specific lenses utilized (`24mm Main`, `13mm Ultra Wide`, `120mm Telephoto`).

### 4. DaVinci Resolve Grade Simulator
- An interactive drag-slider allowing clients to preview your post-production grading nodes live on your studio suit portrait (`sahil_suit.jpg`).
- Slides to reveal the flat, desaturated Log profile vs. the final sunset-gold graded Rec.709 presentation.

### 5. Behind the Scenes Logs
- An asymmetrical production gallery showcasing vertical and widescreen tiles.
- Houses your metro train portrait (`sahil_metro.jpg`) inside a custom-crop portrait frame styled with a warm-gold color-grading CSS filter.

### 6. Creative Brief Contact Form
- Fully integrated with **Formspree** (`https://formspree.io/f/xrewajda`) for zero-setup, free email brief capturing.
- Custom AJAX handling that submits the form, locks fields, and triggers a dynamic "Transmission Successful" credits card animation without taking the user away from the site.

---

## 🛠️ Technical Specifications

- **Structure**: Semantic HTML5 markup
- **Styling**: Vanilla CSS3 custom properties & Flexbox/Grid
- **Logic**: Vanilla ES6+ JavaScript
- **API**: Formspree Endpoint Form submissions
- **Performance**: Zero external Javascript frameworks or tracking scripts for raw page-load speeds.

---

## 🚀 Setup & Local Execution

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Sumitkate55/WEBPAGE.git
   ```

2. **Run locally**:
   Since the website utilizes video files and Formspree AJAX handlers, it is recommended to run it on a local server. You can spin it up using python or node:
   - **Node.js**:
     ```bash
     npx serve -l 8080
     ```
   - **Python**:
     ```bash
     python3 -m http.server 8080
     ```

3. **Navigate in Browser**:
   Open [http://localhost:8080](http://localhost:8080) to engage the playback!
