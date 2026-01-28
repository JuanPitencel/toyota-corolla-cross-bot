# Toyota Corolla Cross Assistant

A React-based chat interface for querying the Toyota Corolla Cross Hybrid Owner's Manual using AI. This is the frontend component of a complete RAG (Retrieval-Augmented Generation) system.

## 🚗 Demo

**Live Demo:** [https://toyota-corolla-cross-bot.vercel.app](https://toyota-corolla-cross-bot.vercel.app)

![Toyota Assistant Demo](./public/demo-screenshot.png)

## 🎯 Features

- 💬 Chat interface with AI-powered responses
- 🤖 Custom bot avatar (Yuki - your Toyota assistant)
- ⚡ Quick action buttons for common questions
- 🌐 Supports questions in English and Spanish
- 📱 Fully responsive design
- ✨ Welcome animation on first load
- 🎨 Toyota-inspired design system

## 🔧 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Lucide React** - Icons

## 📦 Installation
```bash
git clone https://github.com/JuanPitencel/toyota-corolla-cross-bot.git
cd toyota-corolla-cross-bot
npm install
```

## ⚙️ Configuration

Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

Edit `.env` with your API URL:
```env
VITE_API_URL=https://your-ragquery-server.railway.app
```

For local development with the backend running locally:
```env
VITE_API_URL=http://localhost:8000
```

## 🖥️ Running Locally
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure
```
toyota-corolla-cross-bot/
├── public/
│   └── toyotaBot-.webp       # Bot avatar image
├── src/
│   ├── assets/               # Images and static assets
│   ├── components/
│   │   ├── ui/               # shadcn/ui components
│   │   ├── Header.tsx        # App header with Toyota branding
│   │   ├── ChatInterface.tsx # Main chat component
│   │   └── WelcomeAnimation.tsx # Initial loading animation
│   ├── pages/
│   │   ├── Index.tsx         # Home page
│   │   └── NotFound.tsx      # 404 page
│   ├── App.tsx               # Main app component
│   ├── index.css             # Global styles & Tailwind
│   └── main.tsx              # Entry point
├── .env.example
├── tailwind.config.ts
├── vite.config.ts
└── package.json
```

## 🚀 Deploy to Vercel

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variable:
   - `VITE_API_URL` = `https://your-ragquery-server.railway.app`
4. Deploy

## 🎨 Customization

### Change the Bot Avatar

Replace `public/toyotaBot-.webp` with your own image.

### Modify Quick Actions

Edit the `quickActions` array in `src/components/ChatInterface.tsx`:
```typescript
const quickActions = [
  { icon: Settings, label: 'Your Label', topic: 'Your question prompt' },
  // Add more actions...
];
```

### Update Branding

- Edit `src/components/Header.tsx` for logo and title
- Modify colors in `src/index.css` (CSS variables)

## 🏗️ Architecture
```
┌─────────────────────────────────────┐
│         Toyota Assistant UI         │
│         (This Project)              │
└─────────────────┬───────────────────┘
                  │ HTTP POST /chat
                  ▼
┌─────────────────────────────────────┐
│         RAGQuery Server             │
│   github.com/JuanPitencel/          │
│       ragquery-server               │
└─────────────────┬───────────────────┘
                  │
        ┌─────────┼─────────┐
        ▼         ▼         ▼
┌────────────┐ ┌────────┐ ┌────────────┐
│   Qdrant   │ │  Groq  │ │HuggingFace │
│   Cloud    │ │  API   │ │ Inference  │
│ (vectors)  │ │ (LLM)  │ │(embeddings)│
└────────────┘ └────────┘ └────────────┘
```

## 🤝 Related Projects

This is part of a complete RAG system:

- **[literag-ingest](https://github.com/JuanPitencel/literag-ingest)** - Local PDF processing pipeline
- **[ragquery-server](https://github.com/JuanPitencel/ragquery-server)** - Backend FastAPI server

## 🛠️ Build for Production
```bash
npm run build
```

Output will be in the `dist/` folder.

## 📄 License

MIT

## 👤 Author

**Juan Pitencel**
- GitHub: [@JuanPitencel](https://github.com/JuanPitencel)
