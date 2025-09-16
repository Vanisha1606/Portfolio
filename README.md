# Vanisha Garg - Portfolio Website

A modern, responsive portfolio website showcasing my work as a Full-Stack Developer. Built with Next.js, TypeScript, and Tailwind CSS featuring a dark theme with purple/blue gradients and glassmorphism effects.

## ✨ Features

- **Modern Design**: Dark theme with purple/blue gradients and glassmorphism effects
- **Responsive**: Fully responsive design that works on all devices
- **Smooth Animations**: Subtle animations and hover effects throughout
- **Interactive Navigation**: Smooth scrolling between sections
- **Project Showcase**: Display of GitHub projects with direct links
- **Achievements Section**: Highlighting accomplishments and recognitions
- **Contact Integration**: Direct links to LinkedIn, GitHub, and email

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (version 18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone or download the project**
   \`\`\`bash
   # If you have the ZIP file, extract it
   # Or if you have git access:
   git clone <repository-url>
   cd vanisha-portfolio
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the website.

### Build for Production

To create a production build:

\`\`\`bash
npm run build
npm run start
\`\`\`

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono
- **Analytics**: Vercel Analytics

## 📁 Project Structure

\`\`\`
vanisha-portfolio/
├── app/
│   ├── globals.css          # Global styles and design tokens
│   ├── layout.tsx           # Root layout with fonts and metadata
│   └── page.tsx             # Main page with all sections
├── components/
│   ├── ui/                  # Reusable UI components (shadcn/ui)
│   ├── about-section.tsx    # About me section
│   ├── achievements-section.tsx # Achievements and recognitions
│   ├── contact-section.tsx  # Contact information and links
│   ├── hero-section.tsx     # Hero/landing section
│   ├── navigation.tsx       # Navigation bar
│   └── projects-section.tsx # Projects showcase
├── public/                  # Static assets
├── README.md               # This file
└── package.json            # Dependencies and scripts
\`\`\`

## 🎨 Customization

### Colors
The color scheme is defined in `app/globals.css`. Main colors:
- **Primary**: `#6b5b9a` (Purple)
- **Secondary**: `#4a90e2` (Blue)
- **Background**: `#0a0a0f` (Dark)

### Content
Update your personal information in:
- `components/hero-section.tsx` - Name and introduction
- `components/about-section.tsx` - About me content and tech stack
- `components/projects-section.tsx` - Project details and GitHub links
- `components/achievements-section.tsx` - Achievements and recognitions
- `components/contact-section.tsx` - Contact links

### Links
Update your social media and contact links:
- LinkedIn: `https://www.linkedin.com/in/vanishagarg16/`
- GitHub: `https://github.com/vanisha1606`
- Email: `vanishag1606@gmail.com`

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms
The website can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📞 Contact

**Vanisha Garg**
- LinkedIn: [vanishagarg16](https://www.linkedin.com/in/vanishagarg16/)
- GitHub: [vanisha1606](https://github.com/vanisha1606)
- Email: vanishag1606@gmail.com

---

Made with ❤️ by Vanisha Garg
