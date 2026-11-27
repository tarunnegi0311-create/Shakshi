# Tarun & Shakshi ❤️ Romantic Website

An aesthetic, interactive, and romantic web application created for **Tarun** to send to **Shakshi**.

---

## ✨ Features

1. **Aesthetic Romantic UI**:
   - Soft glowing ambient background, floating hearts canvas, and glassmorphic card design.
   - Built-in Web Audio API romantic chime synthesizer (plays dreamy music box notes without requiring heavy audio files).

2. **Step-by-Step Hinglish Romantic Questions**:
   - **Q1 (First Impression)**: Interactive choices (*"Ye ladka thoda cute hai!"*, *"Apna sa laga ❤️"*, etc.) + custom text field.
   - **Q2 (Sweet Memory)**: Heartfelt memory prompt with custom textarea.
   - **Q3 (Dream Date)**: Visual selectable cards (*Late Night Drive + Chai*, *Candlelight Dinner*, *Cozy Movie Night*, *Beach Sunset Walk*).
   - **Q4 (Cute Habits)**: Things she loves about Tarun.
   - **Q5 (Playful Runaway Button)**: *"Will you always be Tarun's favorite person forever?"* — The "NO" button dodges and moves away whenever hovered or tapped, showing funny playful messages until she clicks "YES! ❤️".
   - **Q6 (Secret Love Letter)**: Space for Shakshi to write a heartfelt letter to Tarun.

3. **How Tarun Views Shakshi's Replies**:
   - **Direct WhatsApp Send**: When Shakshi completes the questions, a WhatsApp button opens directly with all her romantic replies formatted with emojis.
   - **Tarun's Secret Portal (Admin Dashboard)**:
     - Click the subtle **🔒 lock icon** in the top right, or press `Ctrl + Shift + L`, or visit `your-site.com/#admin`.
     - Enter secret PIN: `143` (Tarun can change this PIN in Settings).
     - See all her answers, timestamp, and option to copy the summary.
   - **Love Code Backup**: Shakshi can also copy an encrypted "Love Code" and send it to Tarun, which he can paste into the portal to decrypt instantly.

---

## 🚀 How to Run Locally

You can simply open `index.html` in any web browser, or run a lightweight local server:

```bash
# Using Python
python3 -m http.server 8000

# Open in browser:
http://localhost:8000
```

---

## 🌐 100% Free Hosting (Step-by-Step)

### Option 1: Netlify Drop (Easiest - 1 Minute, No Terminal Needed)
1. Go to [netlify.com/drop](https://app.netlify.com/drop) (login or sign up free).
2. Drag and drop this entire folder (`Tarun love`) onto the page.
3. Done! You will get an instant live URL (e.g. `tarun-shakshi-love.netlify.app`).

### Option 2: Vercel (Fast & Custom Domain)
1. Install Vercel CLI (optional) or push to GitHub and import into [vercel.com](https://vercel.com).
2. If using Vercel CLI:
   ```bash
   npx vercel
   ```
3. Follow prompts to deploy instantly.

### Option 3: GitHub Pages
1. Push this folder to a GitHub repository (e.g., `tarun-love`).
2. Go to **Settings** > **Pages** > Select branch `main` and root `/`.
3. Your live link will be: `https://<username>.github.io/tarun-love/`.

---

## ⚙️ Customization

Open `js/config.js` to change:
- `boyName` & `girlName`
- `adminPin` (Default is `143`)
- `whatsappNumber` (e.g. `919876543210` so Shakshi's answers go directly to Tarun's phone)
- Questions and choices.
