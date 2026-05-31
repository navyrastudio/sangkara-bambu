# Component Guide - Sangkara Bambu Website

## Overview
Panduan lengkap untuk semua components yang digunakan dalam website Sangkara Bambu.

---

## 🎯 UI Components (`/components/ui/`)

### 1. Container.tsx
**Gunaan**: Wrapper responsive untuk content

**Props**:
```typescript
interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "sm" | "lg";
}
```

**Usage**:
```tsx
import Container from "@/components/ui/Container";

<Container size="default">
  <h1>Hello World</h1>
</Container>
```

**Sizes**:
- `sm`: max-w-2xl (narrow)
- `default`: max-w-6xl (standard)
- `lg`: max-w-7xl (wide)

---

### 2. Button.tsx
**Gunaan**: Reusable button component dengan variants

**Props**:
```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}
```

**Usage**:
```tsx
import Button from "@/components/ui/Button";

// Primary button
<Button variant="primary" size="lg">
  Klik Saya
</Button>

// Secondary button
<Button variant="secondary" size="md">
  Lihat Detail
</Button>

// Outline button
<Button variant="outline" size="sm">
  Baca Lebih Lanjut
</Button>
```

**Variants**:
- `primary`: Charcoal background, white text
- `secondary`: Soft lilac background, charcoal text
- `outline`: Border charcoal, charcoal text

**Sizes**:
- `sm`: px-4 py-2
- `md`: px-6 py-3
- `lg`: px-8 py-4

---

### 3. AnimatedSection.tsx
**Gunaan**: Scroll reveal animations dengan Intersection Observer

**Props**:
```typescript
interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}
```

**Usage**:
```tsx
import AnimatedSection from "@/components/ui/AnimatedSection";

<AnimatedSection delay={0.2}>
  <h2>Konten yang akan ter-animate</h2>
</AnimatedSection>
```

**Features**:
- Auto-trigger saat section masuk viewport
- Delay support untuk staggered animations
- Fade + slide up animation
- Performance optimized dengan Intersection Observer

---

### 4. ScrollIndicator.tsx
**Gunaan**: Animated scroll indicator

**Usage**:
```tsx
import ScrollIndicator from "@/components/ui/ScrollIndicator";

<ScrollIndicator />
```

**Features**:
- Animated chevron icon
- Auto-looping animation
- Minimal dan elegant

---

## 📄 Section Components (`/components/sections/`)

### 1. Navbar.tsx
**Gunaan**: Main navigation bar

**Features**:
- ✅ Floating navbar
- ✅ Scroll-to-smooth links
- ✅ Mobile responsive hamburger menu
- ✅ Glassmorphism effect saat scroll
- ✅ Fixed position

**Customization**:
```tsx
// Edit navigation links di /data/constants.ts
export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  // ... tambah/edit links
];
```

---

### 2. Hero.tsx
**Gunaan**: Full-screen hero section

**Features**:
- ✅ Full screen height
- ✅ Background image dengan overlay
- ✅ Animated headline (72px)
- ✅ Emotional tagline
- ✅ CTA buttons (primary & outline)
- ✅ Scroll indicator

**Customization**:
```tsx
// Edit di Hero.tsx
- Headline text: "Kerajinan Alami untuk Kehidupan yang Lebih Bermakna"
- Subheading: Edit di component
- CTA buttons: Sesuaikan text & onClick handler
- Background image: Edit src di <Image>
```

---

### 3. About.tsx
**Gunaan**: Brand philosophy section

**Features**:
- ✅ Asymmetrical layout (image + text)
- ✅ Features grid (4 cards)
- ✅ Hover effects di cards
- ✅ Responsive 1-2 columns

**Content**:
```tsx
// Edit features array di About.tsx
const features = [
  {
    title: "Sustainable",
    description: "Bahan 100% alami..."
  },
  // ... tambah features
];
```

---

### 4. Products.tsx
**Gunaan**: Featured products showcase

**Features**:
- ✅ 4-column grid (desktop), 2 (tablet), 1 (mobile)
- ✅ Product cards dengan hover zoom
- ✅ Category label
- ✅ Image + title + description

**Data Source**:
```tsx
// Edit di /data/constants.ts
export const FEATURED_PRODUCTS = [
  {
    id: 1,
    name: "Lampu Bambu",
    category: "Pencahayaan",
    image: "https://...",
    description: "..."
  },
  // ... tambah produk
];
```

---

### 5. Process.tsx
**Gunaan**: Production process timeline

**Features**:
- ✅ Vertical timeline dengan animated icons
- ✅ 5 production steps
- ✅ Icon integration (Lucide React)
- ✅ Staggered animations

**Steps**:
```tsx
// Edit di /data/constants.ts
export const PRODUCTION_PROCESS = [
  {
    id: 1,
    step: "Pemilihan Bambu",
    description: "...",
    icon: "Leaf", // Lucide icon name
  },
  // ... tambah steps
];
```

**Available Icons**: Leaf, Hammer, Wrench, Sparkles, CheckCircle

---

### 6. Impact.tsx
**Gunaan**: Social impact statistics

**Features**:
- ✅ 4 statistic cards
- ✅ Large numbers + labels
- ✅ Hover effects
- ✅ Responsive 2-4 columns

**Data**:
```tsx
// Edit di /data/constants.ts
export const IMPACT_STATS = [
  {
    id: 1,
    number: "250+",
    label: "Pengrajin Lokal Diberdayakan",
    description: "..."
  },
  // ... tambah stats
];
```

---

### 7. Gallery.tsx
**Gunaan**: Masonry gallery showcase

**Features**:
- ✅ Masonry layout (responsive)
- ✅ Hover overlay effects
- ✅ Image titles
- ✅ Click-to-expand ready

**Gallery Images**:
```tsx
// Edit di /data/constants.ts
export const GALLERY_IMAGES = [
  {
    id: 1,
    src: "https://...",
    alt: "Workshop Bambu",
    category: "workshop"
  },
  // ... tambah images
];
```

---

### 8. Testimonials.tsx
**Gunaan**: Customer testimonials section

**Features**:
- ✅ 3-column grid
- ✅ Star ratings
- ✅ Customer avatars
- ✅ Quote styling

**Testimonials Data**:
```tsx
// Edit di /data/constants.ts
export const TESTIMONIALS = [
  {
    id: 1,
    name: "Rina Wijaya",
    role: "Interior Designer",
    content: "Produk Sangkara Bambu...",
    avatar: "https://..."
  },
  // ... tambah testimonials
];
```

---

### 9. Contact.tsx
**Gunaan**: Contact form & information

**Features**:
- ✅ Contact form (4 fields)
- ✅ Contact information cards
- ✅ Social media links
- ✅ Dual column layout

**Form Fields**:
- Name (text)
- Email (email)
- Subject (select)
- Message (textarea)

**Contact Info**:
```tsx
// Edit di /data/constants.ts
export const CONTACT_INFO = {
  address: "...",
  email: "...",
  phone: "...",
  hours: "...",
  instagram: "...",
  facebook: "...",
};
```

**Subject Options**:
- Pertanyaan Produk
- Pemesanan
- Kerjasama
- Lainnya

---

### 10. Footer.tsx
**Gunaan**: Website footer

**Features**:
- ✅ Brand description
- ✅ Navigation links
- ✅ Quick links
- ✅ Social media icons
- ✅ Copyright info

**Content** berasal dari:
- NAV_LINKS
- CONTACT_INFO
- Hardcoded text

---

## 🎨 Styling System

### Colors (`tailwind.config.ts`)
```typescript
colors: {
  charcoal: "#1C1C1C",        // Primary dark
  "soft-gray": "#6B7280",     // Secondary text
  "sage-green": "#4A7C59",    // Accent green
  "light-sage": "#D4E8D4",    // Light green
  "beige-natural": "#F5F1EB", // Light background
  "forest-dark": "#2D5016",   // Dark green
}
```

### Typography
```typescript
fontSize: {
  "display-lg": "72px",    // Headline utama
  "display-md": "56px",    // Headline besar
  "heading-lg": "32px",    // Subheading
  "body-lg": "18px",       // Body text besar
  "body-base": "16px",     // Body text default
  "body-sm": "14px",       // Caption text
}
```

### Spacing
```typescript
spacing: {
  "section-padding": "120px",     // Default section padding
  "section-padding-md": "80px",   // Medium padding
  "section-padding-sm": "60px",   // Small padding
}
```

### Animations
```typescript
animation: {
  "fade-in": "fadeIn 0.6s ease-out",
  "fade-up": "fadeUp 0.6s ease-out",
  "scale-in": "scaleIn 0.6s ease-out",
}
```

---

## 🔄 Common Patterns

### 1. Adding New Product
```tsx
// 1. Add ke FEATURED_PRODUCTS di /data/constants.ts
{
  id: 5,
  name: "Produk Baru",
  category: "Kategori",
  image: "https://images.unsplash.com/...",
  description: "Deskripsi produk"
}

// 2. Component auto-render dengan grid layout
```

### 2. Modifying Section Content
```tsx
// Edit langsung di /data/constants.ts
// Component akan auto-update

// Contoh: Mengubah judul navbar
export const NAV_LINKS = [
  { label: "Home Baru", href: "#home" }, // Changed
  // ...
];
```

### 3. Adding Animation
```tsx
// Import AnimatedSection
import AnimatedSection from "@/components/ui/AnimatedSection";

// Wrap component
<AnimatedSection delay={0.2}>
  <YourContent />
</AnimatedSection>

// Adjust delay untuk staggered effect
```

### 4. Custom Button
```tsx
<Button 
  variant="primary" 
  size="lg"
  onClick={handleClick}
  className="custom-class"
>
  Custom Text
</Button>
```

---

## 🛠️ Development Tips

1. **Hot Reload**: Perubahan file auto-reload di dev server
2. **TypeScript**: Hover di components untuk melihat props
3. **Responsive**: Test dengan devtools (F12) Responsive Design Mode
4. **Colors**: Use CSS variables dan Tailwind classes
5. **Images**: Optimize dengan next/image
6. **Icons**: Browse di [lucide.dev](https://lucide.dev)

---

## 📚 Further Customization

### Adding Dark Mode
```tsx
// Update tailwind.config.ts
darkMode: 'class',

// Use di component
<div className="dark:bg-gray-900">
  Dark mode ready
</div>
```

### Custom Fonts
```tsx
// app/layout.tsx
import { YourFont } from "next/font/google";

const customFont = YourFont({
  variable: "--font-custom",
});
```

### New Section
```tsx
// 1. Create components/sections/NewSection.tsx
// 2. Add export di components/sections/index.ts
// 3. Import dan add ke page.tsx
```

---

**Last Updated**: May 2026  
**Version**: 1.0.0  
**Maintained by**: Frontend Team
