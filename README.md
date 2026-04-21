# ⚡ AI Voiceover Generator

Generează 3 variante de scripturi voice-over optimizate pentru **ElevenLabs**, **TikTok Ads** și **Meta Ads** — în 10 secunde.

Built with **Next.js 14** + **Claude claude-sonnet-4-20250514 API**.

---

## 🚀 Deploy pe Vercel (5 minute)

### 1. Urcă pe GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/voiceover-generator.git
git push -u origin main
```

### 2. Conectează la Vercel
- Mergi la [vercel.com](https://vercel.com) → **New Project**
- Importă repo-ul tău de pe GitHub
- Click **Deploy** (Vercel detectează automat Next.js)

### 3. Adaugă API Key
- În Vercel Dashboard → **Settings** → **Environment Variables**
- Adaugă:
  ```
  ANTHROPIC_API_KEY = sk-ant-xxxxxxxxx
  ```
- Click **Save** → **Redeploy**

✅ **Gata! Aplicația e live.**

---

## 💻 Rulare Locală

```bash
# 1. Instalează dependențele
npm install

# 2. Creează fișierul de env
cp .env.example .env.local
# Editează .env.local și adaugă API key-ul tău

# 3. Pornește serverul
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000)

---

## 📁 Structura Proiectului

```
voiceover-generator/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.js          # API route securizat (Anthropic call)
│   ├── VoiceoverGenerator.js     # Frontend principal
│   ├── layout.js                 # Root layout + fonts
│   └── page.js                   # Home page
├── .env.example                  # Template pentru variabile de mediu
├── .gitignore
├── next.config.js
└── package.json
```

---

## 🔑 Obține API Key Anthropic

1. Mergi la [console.anthropic.com](https://console.anthropic.com)
2. **API Keys** → **Create Key**
3. Copiază key-ul și adaugă-l în Vercel Environment Variables

---

## ✨ Features

- 🎯 **3 unghiuri de copywriting**: Problem-Solution, UGC Style, Authority
- 📝 **~600 caractere** per script (30-45 secunde voice-over)
- 🔊 **Optimizat pentru ElevenLabs** — text natural, pauze strategice
- 📋 **Copy cu un click** pentru fiecare variantă
- 🔒 **API key securizat** pe server (nu e expus în browser)
