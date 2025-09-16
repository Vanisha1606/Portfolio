# Quick Setup Guide

## 🚀 Run on Your Laptop

### Method 1: Using npm (Recommended)

1. **Extract the ZIP file** (if downloaded from v0)
2. **Open terminal/command prompt** in the project folder
3. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`
4. **Start development server:**
   \`\`\`bash
   npm run dev
   \`\`\`
5. **Open browser:** Go to `http://localhost:3000`

### Method 2: Using yarn

1. **Extract the ZIP file**
2. **Open terminal** in the project folder
3. **Install dependencies:**
   \`\`\`bash
   yarn install
   \`\`\`
4. **Start development server:**
   \`\`\`bash
   yarn dev
   \`\`\`
5. **Open browser:** Go to `http://localhost:3000`

## 🛠️ Customization

### Update Your Information

1. **Personal Details** - Edit `components/hero-section.tsx`
2. **About Section** - Edit `components/about-section.tsx`
3. **Projects** - Edit `components/projects-section.tsx`
4. **Achievements** - Edit `components/achievements-section.tsx`
5. **Contact Links** - Edit `components/contact-section.tsx`

### Change Colors

Edit `app/globals.css` and modify the CSS variables:
\`\`\`css
--primary: #6b5b9a;     /* Your brand color */
--secondary: #4a90e2;   /* Accent color */
\`\`\`

## 📱 Test Responsiveness

- **Desktop:** Default view
- **Tablet:** Resize browser window or use dev tools
- **Mobile:** Use browser dev tools mobile view

## 🚀 Deploy Online

1. **GitHub:** Push code to GitHub repository
2. **Vercel:** Connect GitHub repo to Vercel for free hosting
3. **Custom Domain:** Add your domain in Vercel settings

## ❓ Troubleshooting

- **Port 3000 busy?** Use `npm run dev -- -p 3001`
- **Dependencies error?** Delete `node_modules` and run `npm install` again
- **Build errors?** Check all imports and file paths

Need help? Contact: vanishag1606@gmail.com
