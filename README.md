# LearnWorlds Affiliate Landing Page

A world-class, high-conversion landing page designed to promote LearnWorlds through affiliate marketing. This project features a modern minimalist design, sophisticated animations, and a fully responsive layout built with React, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern Minimalist Design**: Clean aesthetic with white background and vibrant teal accents (#00D9FF).
- **Smooth Animations**: Powered by Framer Motion for scroll-triggered fade-ins, hover effects, and staggered entrances.
- **Responsive Layout**: Fully optimized for desktop, tablet, and mobile devices.
- **Conversion Focused**: Strategically placed Call-to-Action (CTA) buttons with affiliate link placeholders.
- **High-Quality Assets**: Custom illustrations for hero, features, and success stories sections.
- **Component-Based**: Built with reusable React components and shadcn/ui for consistency.

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: shadcn/ui (Radix UI)
- **Routing**: Wouter

## 💻 Local Setup Guide

Follow these steps to set up the project on your local machine for further development.

### Prerequisites

- **Node.js**: Version 18 or higher (v20+ recommended)
- **Package Manager**: pnpm (recommended), npm, or yarn

### Installation

1. **Clone or Download the Repository**
   Download the project files to your local machine.

2. **Install Dependencies**
   Open your terminal, navigate to the project directory, and run:
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start Development Server**
   Run the local development server to view the site:
   ```bash
   pnpm dev
   # or
   npm run dev
   ```
   The site will be available at `http://localhost:5173` (or similar port).

## 📝 Customization

### Adding Your Affiliate Links

The project uses a placeholder `[YOUR_AFFILIATE_LINK_HERE]` for all CTA buttons. To add your actual affiliate link:

1. Open `client/src/pages/Home.tsx` in your code editor.
2. Search for `[YOUR_AFFILIATE_LINK_HERE]`.
3. Replace all occurrences with your unique LearnWorlds affiliate URL.

### Modifying Content

- **Text Content**: All text is located in `client/src/pages/Home.tsx`. You can edit headlines, descriptions, and testimonials directly in the JSX.
- **Images**: Images are stored in `client/public/images/`. You can replace them with your own assets, keeping the same filenames or updating the references in `Home.tsx`.
- **Colors**: The color palette is defined in `client/src/index.css`. You can adjust the `--primary` and `--accent` variables to change the theme colors.

## 🚢 Deployment

This project is a static site and can be deployed to any static hosting provider.

### Build for Production

Generate the production-ready files:
```bash
pnpm build
# or
npm run build
```
The output will be in the `dist` folder.

### Hosting Options

- **Vercel**: Drag and drop the project folder or connect your GitHub repository. Vercel automatically detects Vite projects.
- **Netlify**: Drag and drop the `dist` folder or connect via Git.
- **GitHub Pages**: Use a GitHub Action to build and deploy the `dist` folder.

## 📄 License

This project is open source and available for personal and commercial use.
