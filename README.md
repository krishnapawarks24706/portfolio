# Krishna Nitin Pawar - Portfolio Website

A modern, production-ready portfolio website showcasing Krishna Nitin Pawar's skills, projects, certifications and job simulations.

> All personal content lives in `data/profile.ts` (plus `constants.tsx` for skills and projects). Values written as `[ADD ...]` are placeholders still to be filled in.

## ✨ Features

### 🤖 AI-Powered Chatbot
- Smart portfolio assistant using Google Gemini AI
- Fallback knowledge base for offline functionality
- Quick action buttons for common questions
- Voice synthesis support
- Mobile responsive design

### 🎨 Modern Design
- Responsive design with Tailwind CSS
- Smooth animations with Framer Motion
- Dark/Light theme support
- Interactive components and hover effects

### 🔐 Production-Ready
- Rate limiting on API endpoints
- CORS protection
- Input validation and sanitization
- Environment-based configuration
- Optimized build with code splitting
- Security best practices implemented

### 📱 Mobile-First
- Fully responsive across all devices
- Touch-friendly interactions
- Optimized performance

## 🚀 Quick Start

### Prerequisites
- Node.js v16 or higher
- npm or yarn

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your credentials:
   - `GEMINI_API_KEY`: Get from [Google AI Studio](https://aistudio.google.com/app/apikey)
   - `EMAIL_*`: SMTP configuration for contact form
   - `ADMIN_*`: Admin panel credentials

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   Navigate to `http://localhost:3000`

## 📦 Production Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy

**Vercel (Recommended):**
```bash
npm i -g vercel
vercel
```

**Netlify:**
```bash
npm i -g netlify-cli
netlify deploy --prod
```

**Build for production:**
```bash
npm run build:prod
```

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS, Framer Motion, GSAP
- **Backend:** Express.js, Nodemailer
- **AI:** Google Gemini API
- **Forms:** React Hook Form, Yup validation
- **Deployment:** Vercel/Netlify ready

## 📁 Project Structure

```
portfolio/
├── admin/              # Admin dashboard
├── components/         # Reusable components
├── constants/          # App constants
├── context/           # React context providers
├── hooks/             # Custom React hooks
├── pages/             # Page components
├── sections/          # Main sections (Hero, About, etc.)
├── server/            # Express API server
├── services/          # API services
├── types/             # TypeScript types
├── .env.example       # Environment variables template
├── DEPLOYMENT.md      # Deployment guide
├── SECURITY.md        # Security documentation
└── README.md          # This file
```

## 🔧 Available Scripts

- `npm run dev` - Start development server (frontend + backend)
- `npm run build` - Build for production
- `npm run build:prod` - Build with production optimizations
- `npm run preview` - Preview production build
- `npm run server` - Start backend server only
- `npm start` - Start production server

## 🔐 Security

This project implements several security measures:

- Rate limiting (5 requests/minute per IP)
- CORS protection with configurable origins
- Input validation and sanitization
- Payload size limits
- Environment-based logging
- No exposed secrets in code

See [SECURITY.md](./SECURITY.md) for complete security documentation.

## 🤖 Chatbot Features

The AI chatbot can answer questions about:

- Technical skills and expertise
- Project details and case studies
- Professional experience
- Education and certifications
- Contact information

**Fallback Mode:** Works without API key using knowledge base.

## 📧 Contact Form

The contact form includes:

- Email validation
- Rate limiting
- Auto-reply to visitors
- Admin notification emails
- Error handling

**Setup:** Configure SMTP settings in `.env.local` (Gmail App Password recommended)

## 🎨 Customization

1. **Update personal info** in `constants.tsx`
2. **Modify theme colors** in `index.html` CSS variables
3. **Add projects** via admin panel at `/#/admin`
4. **Customize chatbot** knowledge base in `services/portfolioKnowledgeBase.ts`

## 🐛 Troubleshooting

**Build errors:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Email not sending:**
- Verify SMTP credentials
- Use Gmail App Password (not regular password)
- Check firewall settings

**API not working:**
- Ensure server is running on port 3001
- Check CORS configuration
- Verify environment variables

## 📈 Performance

- Lighthouse Score: 95+ (Performance)
- Code splitting for optimal loading
- Lazy loading for images
- Optimized bundle size

## 🤝 Contributing

This is a personal portfolio project, but suggestions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this as a template for your own portfolio!

## 📞 Contact

- **Email:** krishnapawarks24706@gmail.com
- **Portfolio:** [Your deployed URL]
- **GitHub:** [Your GitHub profile]

---

Built by Krishna Nitin Pawar
