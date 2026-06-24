# AI Portfolio Generator 🚀

A stunning, modern SaaS-level AI Portfolio Generator web app built with React, Vite, Tailwind CSS, and Framer Motion. Create beautiful, responsive portfolios with AI assistance and deploy instantly to Vercel.

## ✨ Features

### 🎨 Design & UI
- **Premium SaaS UI** - Glassmorphism effects, smooth animations, and modern design
- **Fully Responsive** - Mobile-first approach, works perfectly on all devices
- **Dark Theme** - Beautiful dark mode with gradient backgrounds
- **Smooth Animations** - Framer Motion for elegant page transitions
- **Real-time Preview** - Live preview of your portfolio while editing

### 🧠 AI & Automation
- **AI Bio Generator** - Generate compelling bios with a single click
- **Template System** - 4+ stunning pre-designed templates
- **One-Click Customization** - Color picker, font selector, dark/light mode

### 📝 Portfolio Builder
- **Drag & Drop Interface** - Reorder sections easily
- **Skills Management** - Add, edit, and remove skills with tag UI
- **Project Showcase** - Create project cards with descriptions
- **Social Links** - Add social media and contact information
- **Profile Image** - Upload and customize your profile picture

### 🔐 Authentication
- **Signup & Login** - Clean authentication UI (frontend-only demo)
- **Protected Routes** - Secure dashboard access
- **Session Management** - Zustand for state management

### 📤 Export & Deploy
- **JSON Export** - Download your portfolio data
- **Vercel Deployment** - One-click deploy integration
- **Share Features** - Easy portfolio sharing

## 🏗️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Routing**: React Router
- **UI Components**: Custom + Lucide Icons
- **Notifications**: React Hot Toast

## 📦 Installation

### Prerequisites
- Node.js 16+ and npm/pnpm/yarn

### Setup

1. **Install dependencies**
```bash
npm install
# or
pnpm install
# or
yarn install
```

2. **Create environment file**
```bash
cp .env.example .env.local
```

3. **Start development server**
```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

The app will open at `http://localhost:3000`

## 🚀 Build & Deployment

### Build for Production
```bash
npm run build
# or
pnpm build
# or
yarn build
```

### Preview Production Build
```bash
npm run preview
# or
pnpm preview
# or
yarn preview
```

### Deploy to Vercel

#### Option 1: Using Vercel CLI
```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy
vercel
```

#### Option 2: Using Git Integration
1. Push your code to GitHub
2. Connect your repository to Vercel at [vercel.com](https://vercel.com)
3. Vercel will automatically build and deploy on every push

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── Input.jsx
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   └── Toast.jsx
├── pages/              # Page components
│   ├── LandingPage.jsx
│   ├── LoginPage.jsx
│   ├── SignupPage.jsx
│   ├── DashboardPage.jsx
│   ├── PortfolioBuilder.jsx
│   ├── TemplatesPage.jsx
│   └── SettingsPage.jsx
├── layouts/            # Layout components
│   └── DashboardLayout.jsx
├── hooks/              # Custom React hooks
│   └── useWindowSize.js
├── store/              # Zustand state management
│   └── useStore.js
├── data/               # Mock data
│   └── mockData.js
├── utils/              # Utility functions
│   └── helpers.js
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles

public/                 # Static assets
├── vite.svg

Config files:
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── vercel.json
└── package.json
```

## 🎯 Usage

### Creating a Portfolio

1. **Sign Up/Login**
   - Click "Get Started" on the landing page
   - Create account with email and password (demo mode accepts any credentials)

2. **Access Dashboard**
   - View your portfolio projects and quick actions
   - Navigate to Portfolio Builder, Templates, or Settings

3. **Build Your Portfolio**
   - Enter your name, email, and bio
   - Use AI to generate a compelling bio
   - Add your skills with the tag input
   - Create project entries with descriptions
   - Preview your portfolio in real-time

4. **Choose a Template**
   - Browse from 4 stunning templates
   - Minimal Developer, Glassmorphism, Dark Futuristic, Creative
   - Instant switching between templates

5. **Customize**
   - Pick your primary color
   - Choose font family
   - Toggle dark/light mode
   - See changes in real-time

6. **Export & Deploy**
   - Download portfolio as JSON
   - Deploy to Vercel with one click
   - Share your portfolio link

## 🎨 Customization

### Colors
Edit `src/index.css` and `tailwind.config.js` to customize the color scheme:

```javascript
// tailwind.config.js
colors: {
  background: '#0f1117',
  foreground: '#e6edf3',
  primary: '#1f6feb',
  secondary: '#238636',
  accent: '#58a6ff',
}
```

### Fonts
Modify font families in `src/index.css` or add new fonts via Google Fonts in `src/layouts/DashboardLayout.jsx`

### Templates
Add new templates in `src/data/mockData.js` and create corresponding template components

## 🔒 Authentication

This is a frontend-only demo app. In production, integrate with:
- Firebase Auth
- Auth0
- Supabase
- NextAuth.js
- Your custom backend

## 📝 Notes

- All data is stored in Zustand state management (persisted in memory)
- For persistent storage, integrate with a backend/database
- AI features are mocked for demonstration
- Deploy the `dist` folder to your hosting provider

## 🤝 Contributing

Feel free to fork, modify, and enhance this project!

## 📄 License

MIT License - feel free to use this in your projects

## 🚀 Performance Optimizations

- Vite for fast development and optimized builds
- Code splitting with React Router
- Lazy loading of routes
- Optimized Tailwind CSS output
- Image optimization recommendations

## 🎯 Next Steps for Production

1. **Add Backend**
   - Create API endpoints for user management
   - Implement real authentication
   - Add database for portfolio storage

2. **Real AI Integration**
   - Integrate OpenAI API for bio generation
   - Add AI-powered project suggestions
   - Implement content optimization

3. **Enhanced Features**
   - Real portfolio preview deployment
   - Collaboration features
   - Analytics dashboard
   - Custom domain support

4. **Performance**
   - Add caching strategies
   - Implement CDN
   - Optimize images
   - Add monitoring

## 📧 Support

For issues, questions, or suggestions, create an issue in the repository.

---

Built with ❤️ using React, Vite, and Tailwind CSS
