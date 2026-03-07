# 💌 UBian Hearts on Air

AI-powered digital radio and interactive audio-dedication platform for the University of Batangas community.

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run the development server
```bash
npm run dev
```

### 3. Open in browser
Visit [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.js          ← Root layout (Navbar + Toast)
│   ├── page.js            ← Home / Hero page
│   ├── page.module.css
│   ├── dedicate/
│   │   ├── page.js        ← Send Dedication page
│   │   └── page.module.css
│   ├── wall/
│   │   ├── page.js        ← Wall of Love page
│   │   └── page.module.css
│   ├── dj/
│   │   ├── page.js        ← DJ Command Center
│   │   └── page.module.css
│   └── analytics/
│       ├── page.js        ← Sentiment & Analytics
│       └── page.module.css
├── components/
│   ├── Navbar.js          ← Navigation bar
│   ├── Navbar.module.css
│   ├── Toast.js           ← Global toast notifications
│   └── Toast.module.css
└── styles/
    └── globals.css        ← Global styles & CSS variables
```

## 🛠 Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Frontend**: React 18
- **Styling**: CSS Modules + Global CSS Variables
- **Fonts**: Playfair Display, DM Sans, Space Mono

## 🔮 Next Steps (Connect Real APIs)
- Firebase Auth → `@/lib/firebase.js`
- OpenAI Whisper → `/api/transcribe` route
- Spotify Web API → `/api/songs` route
- Agora.io → Live streaming in DJ Booth
- Socket.io → Real-time reactions & blind chat
- MongoDB → Wall of Love persistence
