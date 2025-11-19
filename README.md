# 🚀 Developer Portfolio

A modern, interactive portfolio website built with React, TypeScript, and Framer Motion. Features AI-powered chat assistant, dark mode, project showcase, blog integration, and secure contact form.

[![React](https://img.shields.io/badge/React-19.2.0-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2.0-646CFF.svg)](https://vitejs.dev/)
[![Netlify](https://img.shields.io/badge/Netlify-Ready-00C7B7.svg)](https://www.netlify.com/)

## ✨ Features

### 🎨 Design & UX
- **Responsive Design** - Mobile-first approach with seamless desktop experience
- **Dark/Light Theme** - Toggle between themes with smooth transitions
- **Smooth Animations** - Framer Motion for fluid page transitions and interactions
- **Modern UI** - Clean, professional design with gradient accents

### 🔧 Technical Components
- **Hero Section** - Dynamic typing animation with gradient text effects
- **About Section** - Technical skills with expandable categories and Icons8 integration
- **Projects Showcase** - Filterable project grid with live demos and GitHub links
- **Blog Integration** - Medium articles with cover images, reading time, and tags
- **AI Chat Assistant** - Google Gemini-powered chatbot for visitor interaction
- **Resume Viewer** - Embedded PDF resume with download option
- **Contact Form** - Secure serverless contact form with Airtable integration

### 🔒 Security & Performance
- **Netlify Functions** - Serverless backend for secure API key management
- **Rate Limiting** - 5 requests per minute to prevent spam
- **Input Validation** - Client and server-side validation
- **Environment Variables** - Secure credential management
- **Airtable Integration** - Professional data storage for form submissions

## 🛠️ Tech Stack

**Frontend:**
- React 19.2.0
- TypeScript 5.8.2
- Vite 6.2.0
- Framer Motion 11.3.11
- Tailwind CSS (utility-first CSS)

**Backend:**
- Netlify Functions (Serverless)
- Airtable API
- Google Gemini AI

**Tools & Services:**
- Icons8 for technology icons
- Medium API for blog posts
- Git for version control

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Airtable account (for contact form)
- Google AI Studio API key (for AI assistant)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/pate1355/Developer-Portfolio.git
   cd Developer-Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Variables**
   
   Create a `.env` file in the root directory:
   ```env
   # Google Gemini AI (for chatbot)
   GEMINI_API_KEY=your_gemini_api_key_here
   
   # Airtable Configuration (for contact form)
   AIRTABLE_API_KEY=your_airtable_personal_access_token
   AIRTABLE_BASE_ID=your_base_id
   AIRTABLE_TABLE_NAME=Submissions
   ```

4. **Run locally**
   ```bash
   # Development with Vite only
   npm run dev
   
   # Development with Netlify Functions (recommended)
   npm run dev:netlify
   ```

5. **Access the app**
   - Vite only: `http://localhost:3000`
   - With Netlify: `http://localhost:8888`

## 🚀 Deployment

### Deploy to Netlify

1. **Connect to Netlify**
   - Push your code to GitHub
   - Go to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Select your GitHub repository

2. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`

3. **Add Environment Variables**
   
   In Netlify dashboard → Site settings → Environment variables:
   ```
   GEMINI_API_KEY=your_key
   AIRTABLE_API_KEY=your_token
   AIRTABLE_BASE_ID=your_base_id
   AIRTABLE_TABLE_NAME=Submissions
   ```

4. **Deploy**
   - Netlify will auto-deploy on every push to main branch

### Alternative: Deploy to Vercel

1. Install Vercel CLI: `npm install -g vercel`
2. Run: `vercel`
3. Add environment variables in Vercel dashboard
4. Done!

## 📁 Project Structure

```
developer-portfolio/
├── components/           # React components
│   ├── Header.tsx       # Navigation with theme toggle
│   ├── Hero.tsx         # Landing section
│   ├── About.tsx        # About & skills section
│   ├── Projects.tsx     # Project showcase
│   ├── Blog.tsx         # Medium blog integration
│   ├── Contact.tsx      # Contact form
│   ├── Resume.tsx       # Resume viewer
│   ├── AIAssistant.tsx  # AI chatbot
│   ├── Footer.tsx       # Footer with social links
│   └── Icons.tsx        # SVG icon components
├── netlify/
│   └── functions/
│       └── contact.ts   # Serverless contact handler
├── assets/              # Images and static files
├── App.tsx              # Main app component
├── index.tsx            # React entry point
├── constants.ts         # Project data & configuration
├── types.ts             # TypeScript type definitions
├── vite.config.ts       # Vite configuration
├── netlify.toml         # Netlify deployment config
└── package.json         # Dependencies

Documentation:
├── README.md                    # This file
├── AIRTABLE_SETUP.md           # Airtable integration guide
├── NETLIFY_SECURE_SETUP.md     # Security & deployment guide
└── GOOGLE_SHEETS_SETUP.md      # Alternative integration (deprecated)
```

## 🎯 Key Features Explained

### AI Chat Assistant
- Powered by Google Gemini AI
- Answers questions about experience, skills, and projects
- Suggested questions for easy interaction
- Markdown support for formatted responses

### Contact Form
- Serverless architecture with Netlify Functions
- Rate limiting (5 requests/minute per IP)
- Email validation and input sanitization
- Airtable database for submission storage
- Success/error feedback with animations

### Project Filtering
- Filter by category (All, Web Apps, AI/ML, Finance)
- Smooth animations on category change
- Technology tags for each project
- Live demo and GitHub links

### Blog Integration
- Fetch articles from Medium
- Display cover images, tags, and reading time
- Hover effects for better UX
- "Read on Medium" badge

### Theme Toggle
- Persistent theme selection
- Smooth transitions between modes
- System preference detection

## 🔒 Security Features

- ✅ API keys stored in environment variables
- ✅ Serverless functions keep credentials server-side
- ✅ Rate limiting on contact form
- ✅ Input validation (client & server)
- ✅ No sensitive data in frontend bundle
- ✅ CORS protection
- ✅ XSS protection with React

## 📝 Configuration

### Update Personal Information

Edit `constants.ts`:
```typescript
export const PERSONAL_INFO = {
  name: 'Your Name',
  email: 'your.email@example.com',
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  twitter: 'https://twitter.com/yourusername',
};
```

### Add Projects

Edit the `PROJECTS` array in `constants.ts`:
```typescript
{
  title: 'Project Name',
  description: 'Project description',
  category: ProjectCategory.WEB,
  technologies: ['React', 'TypeScript'],
  github: 'https://github.com/...',
  live: 'https://...',
}
```

### Add Skills

Edit the `SKILLS` array in `constants.ts` with Icons8 URLs:
```typescript
{
  name: 'JavaScript',
  icon: Icons8Icon('https://img.icons8.com/color/48/javascript.png'),
  category: SkillCategory.LANGUAGE,
}
```

## 🧪 Testing

### Test Contact Form Locally
```bash
npm run dev:netlify
```
Visit `http://localhost:8888` and submit the contact form. Check your Airtable base for the submission.

### Test Build
```bash
npm run build
npm run preview
```

## 📚 Documentation

- **[AIRTABLE_SETUP.md](AIRTABLE_SETUP.md)** - Complete Airtable integration guide
- **[NETLIFY_SECURE_SETUP.md](NETLIFY_SECURE_SETUP.md)** - Security setup and deployment
- **[GOOGLE_SHEETS_SETUP.md](GOOGLE_SHEETS_SETUP.md)** - Alternative integration (deprecated)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Framer Motion](https://www.framer.com/motion/)
- [Icons8](https://icons8.com/)
- [Netlify](https://www.netlify.com/)
- [Airtable](https://airtable.com/)
- [Google Gemini AI](https://ai.google.dev/)

## 📧 Contact

Feel free to reach out through the contact form on the website or connect via social media links in the portfolio.

---

**Built with ❤️ using React, TypeScript, and modern web technologies**
