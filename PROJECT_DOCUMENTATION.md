# Sangkara Bambu - Company Profile Website

Sebuah website company profile modern, minimalis, dan premium untuk **Sangkara Bambu**, brand lokal yang bergerak di bidang kerajinan bambu modern dan sustainable living.

![Built with Next.js](https://img.shields.io/badge/Built%20with-Next.js-black?style=flat)
![React](https://img.shields.io/badge/React-19.2.4-blue?style=flat)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.3.0-06B6D4?style=flat)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat)

## 🎨 Konsep & Desain

### Brand Values
- 🌿 **Sustainable**: Bahan 100% alami dan ramah lingkungan
- 👥 **Community**: Memberdayakan pengrajin lokal Indonesia
- ✨ **Premium**: Kualitas tertinggi dengan perhatian detail
- 🤝 **Authentic**: Handmade dengan dedikasi

### Desain Aesthetic
- Modern minimalist luxury
- Editorial layout dengan whitespace luas
- Clean typography hierarchy
- Subtle animations dan smooth transitions
- Inspirasi: Aesop, MUJI, Frama Copenhagen

### Color Palette
- **Primary**: Charcoal (#1C1C1C), Putih (#FFFFFF)
- **Secondary**: Sage Green (#4A7C59), Light Sage (#D4E8D4)
- **Tertiary**: Beige Natural (#F5F1EB)
- **Accent**: Soft Gray (#6B7280)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm atau yarn

### Installation

1. **Clone/Navigate ke project**
```bash
cd d:\Pribadi\sangkara-bambu
```

2. **Install dependencies** (jika belum)
```bash
npm install
```

3. **Jalankan development server**
```bash
npm run dev
```

4. **Akses di browser**
```
http://localhost:3000
```

### Build untuk Production
```bash
npm run build
npm start
```

## 📁 Struktur Project

```
sangkara-bambu/
├── app/
│   ├── globals.css          # Global styles & custom properties
│   ├── layout.tsx           # Root layout + metadata SEO
│   ├── page.tsx             # Main page dengan semua sections
│   └── favicon.ico
│
├── components/
│   ├── ui/                  # Reusable UI components
│   │   ├── Container.tsx     # Responsive container
│   │   ├── Button.tsx        # Button variants (primary, secondary, outline)
│   │   ├── AnimatedSection.tsx # Scroll reveal animations
│   │   ├── ScrollIndicator.tsx # Smooth scroll indicator
│   │   └── index.ts         # Export all UI components
│   │
│   └── sections/            # Page sections
│       ├── Navbar.tsx       # Floating responsive navbar
│       ├── Hero.tsx         # Full-screen hero section
│       ├── About.tsx        # Brand philosophy & features
│       ├── Products.tsx     # Featured products grid
│       ├── Process.tsx      # Production timeline
│       ├── Impact.tsx       # Social impact statistics
│       ├── Gallery.tsx      # Masonry gallery
│       ├── Testimonials.tsx # Customer reviews
│       ├── Contact.tsx      # Contact form + info
│       ├── Footer.tsx       # Footer navigation
│       └── index.ts         # Export all sections
│
├── data/
│   └── constants.ts         # Content data & configurations
│
├── lib/                     # Utility functions (untuk future use)
├── public/                  # Static assets
│
├── tailwind.config.ts       # Tailwind CSS configuration
├── next.config.ts           # Next.js configuration
├── postcss.config.mjs        # PostCSS configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Dependencies & scripts
├── package-lock.json        # Locked dependencies
└── README.md                # Documentation (file ini)
```

## 🎯 Features

### ✨ Visual Features
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Smooth scroll behavior
- ✅ Custom cursor styling
- ✅ Floating navbar dengan scroll detection
- ✅ Animated scroll indicators
- ✅ Masonry gallery layout
- ✅ Hover effects dan transitions
- ✅ Dark mode compatible

### 🔧 Technical Features
- ✅ Next.js 16.2.6 (App Router)
- ✅ React 19.2.4 dengan Server Components
- ✅ TypeScript untuk type safety
- ✅ Tailwind CSS v4.3.0 untuk styling
- ✅ Framer Motion untuk animations
- ✅ Lucide React untuk icons
- ✅ next/image untuk image optimization
- ✅ SEO optimized metadata

### 📱 Sections

#### 1. Navbar
- Fixed floating navbar
- Mobile-responsive hamburger menu
- Smooth scroll links
- Glassmorphism effect saat scroll

#### 2. Hero Section
- Full-screen cinematic design
- Animated headline & CTA buttons
- Background image dengan overlay
- Scroll indicator animation

#### 3. About Section
- Brand philosophy & values
- Features grid (4 items)
- Asymmetrical layout
- Image showcase

#### 4. Products Section
- 4-column grid layout
- Product cards dengan hover effects
- Image zoom animation
- Responsive untuk mobile (1 column), tablet (2 columns)

#### 5. Process Section
- Timeline vertical
- 5 production steps
- Icons + descriptions
- Staggered animations

#### 6. Impact Section
- 4 statistics cards
- Hover effects
- Visual hierarchy
- Social mission statement

#### 7. Gallery Section
- Masonry layout (3 columns)
- Hover overlay effects
- Image titles
- Responsive grid

#### 8. Testimonials Section
- 3-column grid
- Star ratings
- Customer avatars
- Quote styling

#### 9. Contact Section
- Contact form dengan 4 fields
- Contact information cards
- Social media links
- Dual column layout (desktop)

#### 10. Footer
- Brand description
- Navigation links
- Social media links
- Copyright info

## 🛠️ Technologies Stack

| Technology | Version | Gunaan |
|-----------|---------|--------|
| **Next.js** | 16.2.6 | Framework & SSR |
| **React** | 19.2.4 | UI library |
| **TypeScript** | ^5 | Type safety |
| **Tailwind CSS** | 4.3.0 | Styling |
| **Framer Motion** | ^11.0.0 | Animations |
| **Lucide React** | ^0.408.0 | Icons |
| **PostCSS** | ^8.5.15 | CSS processing |

## 🎨 Customization

### Mengubah Content
Edit `/data/constants.ts`:
```typescript
export const FEATURED_PRODUCTS = [
  // Edit produk di sini
];

export const IMPACT_STATS = [
  // Edit statistik dampak
];
```

### Mengubah Warna
Edit `tailwind.config.ts`:
```typescript
colors: {
  charcoal: "#1C1C1C",      // Primary dark
  "soft-lilac": "#E9E4F5",  // Secondary
  "beige-natural": "#F5F1EB", // Tertiary
  // ... tambah warna custom
}
```

### Mengubah Typography
Edit `tailwind.config.ts` bagian `fontSize`:
```typescript
fontSize: {
  "display-lg": ["72px", { lineHeight: "1.1" }],
  "heading-md": ["28px", { lineHeight: "1.3" }],
  // ... customize sesuai kebutuhan
}
```

### Mengubah Animasi
Edit `/components/ui/AnimatedSection.tsx` atau gunakan Framer Motion variants

## 📊 Performance Optimization

- ✅ Image optimization dengan next/image
- ✅ CSS purging dengan Tailwind
- ✅ Code splitting otomatis
- ✅ Lazy loading components
- ✅ Intersection Observer untuk animations
- ✅ Optimized font loading
- ✅ Minified CSS & JS

## 🌐 SEO

- ✅ Meta tags & Open Graph
- ✅ Semantic HTML structure
- ✅ Alt text untuk images
- ✅ Responsive design
- ✅ Structured data ready
- ✅ Sitemap support

## 🚢 Deployment

### Vercel (Recommended)
```bash
# Push ke GitHub terlebih dahulu
git push origin main

# Deploy ke Vercel
vercel
```

### Self-hosted
```bash
npm run build
npm start
```

## 📝 Available Scripts

```bash
npm run dev       # Jalankan dev server (localhost:3000)
npm run build     # Build untuk production
npm start         # Jalankan production server
npm run lint      # Run ESLint
```

## 🐛 Troubleshooting

### Build Error: "Unknown utility class"
- Check tailwind.config.ts colors
- Verify colors are defined in theme.extend

### Images not loading
- Verify Unsplash domain is configured di next.config.ts
- Check image URL accessibility

### Styles not applying
- Run `npm install` again
- Clear `.next` folder
- Restart dev server

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev)
- [React Documentation](https://react.dev)

## 📄 License

This project is created for Sangkara Bambu. All rights reserved.

## 👤 Author

Created by: Senior Frontend Engineer & Creative Director

---

**Made with ❤️ for Sangkara Bambu - Kerajinan Alami untuk Kehidupan yang Lebih Bermakna**
