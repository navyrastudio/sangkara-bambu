# 🚀 Quick Reference - Sangkara Bambu Website

## ⚡ Quick Commands

```bash
# Development
npm run dev              # Start dev server (http://localhost:3000)
npm run build           # Build for production
npm start               # Run production server
npm run lint            # Run linter

# Project location
cd d:\Pribadi\sangkara-bambu
```

---

## 🎨 Key Files to Edit

| Need | File | Location |
|------|------|----------|
| Update content | `constants.ts` | `/data/` |
| Change colors | `tailwind.config.ts` | Root |
| Modify styles | `globals.css` | `/app/` |
| Edit sections | `*.tsx` | `/components/sections/` |
| Add new component | Create file | `/components/ui/` or `/components/sections/` |

---

## 📁 Project Structure

```
sangkara-bambu/
├── app/                           # Next.js app folder
│   ├── page.tsx                  # Main page (imports all sections)
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── components/
│   ├── ui/                       # Reusable components
│   └── sections/                 # Page sections
├── data/
│   └── constants.ts              # ALL CONTENT HERE
├── tailwind.config.ts            # Tailwind configuration
└── next.config.ts                # Next.js configuration
```

---

## 🎯 Main Sections

| Section | File | Content |
|---------|------|---------|
| Navigation | `Navbar.tsx` | Top navigation bar |
| Hero | `Hero.tsx` | Full-screen banner |
| About | `About.tsx` | Brand philosophy |
| Products | `Products.tsx` | 4 featured products |
| Process | `Process.tsx` | 5 production steps |
| Impact | `Impact.tsx` | 4 impact statistics |
| Gallery | `Gallery.tsx` | 6 gallery images |
| Testimonials | `Testimonials.tsx` | 3 customer reviews |
| Contact | `Contact.tsx` | Contact form + info |
| Footer | `Footer.tsx` | Footer navigation |

---

## 🛠️ Common Tasks

### Update Product
```typescript
// Edit /data/constants.ts
export const FEATURED_PRODUCTS = [
  {
    id: 1,
    name: "Product Name",
    category: "Category",
    image: "https://...",
    description: "Description"
  },
  // Add more products
];
```

### Change Color
```typescript
// Edit tailwind.config.ts
colors: {
  charcoal: "#NEW_COLOR",
  "soft-lilac": "#NEW_COLOR",
  // More colors...
}
```

### Add Navigation Link
```typescript
// Edit /data/constants.ts
export const NAV_LINKS = [
  { label: "New Link", href: "#section" },
  // More links...
];
```

### Add Testimonial
```typescript
// Edit /data/constants.ts
export const TESTIMONIALS = [
  {
    id: 1,
    name: "Person Name",
    role: "Title",
    content: "Review content",
    avatar: "https://..."
  },
  // More testimonials...
];
```

---

## 🎨 Colors Quick Access

```
Charcoal (Dark):    #1C1C1C
White:              #FFFFFF
Sage Green:         #4A7C59
Light Sage:         #D4E8D4
Beige Natural:      #F5F1EB
Soft Gray:          #6B7280
```

Usage in Tailwind:
```tsx
<div className="bg-charcoal text-white">
<button className="bg-sage-green text-white">
<span className="text-soft-gray">
```

---

## 📱 Responsive Breakpoints

```
Mobile:     < 640px
Tablet:     640px - 1024px
Desktop:    > 1024px

Grid columns:
Mobile:   1 column
Tablet:   2 columns
Desktop:  3-4 columns
```

---

## 🎬 Animation Options

```tsx
<AnimatedSection delay={0.2}>
  Content here
</AnimatedSection>
```

Available animations:
- `fade-in` - Fade in
- `fade-up` - Fade + slide up
- `fade-left` - Fade + slide left
- `fade-right` - Fade + slide right
- `scale-in` - Scale up

---

## 🔗 Important Links

| Resource | Link |
|----------|------|
| Next.js Docs | https://nextjs.org/docs |
| Tailwind Docs | https://tailwindcss.com/docs |
| Framer Motion | https://www.framer.com/motion/ |
| Lucide Icons | https://lucide.dev |
| React Docs | https://react.dev |

---

## 📊 Component Props Quick Ref

### Button
```tsx
<Button 
  variant="primary|secondary|outline"
  size="sm|md|lg"
  onClick={handler}
>
  Text
</Button>
```

### Container
```tsx
<Container size="sm|default|lg">
  Content
</Container>
```

### AnimatedSection
```tsx
<AnimatedSection delay={0.2}>
  Content
</AnimatedSection>
```

---

## ✅ Pre-launch Checklist

- [ ] Update all content in `/data/constants.ts`
- [ ] Update product images (Unsplash or own images)
- [ ] Update contact information
- [ ] Update social media links
- [ ] Test all responsive breakpoints
- [ ] Test all links and forms
- [ ] Check SEO metadata
- [ ] Optimize images
- [ ] Set up analytics
- [ ] Deploy to production

---

## 🐛 Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| Styles not applying | Restart dev server |
| Build fails | Run `npm install` again |
| Images not showing | Check Unsplash URL accessibility |
| Type errors | Run `npm run build` to check |
| Slow performance | Check image sizes, optimize bundles |

---

## 📈 Performance Tips

- Use `next/image` for all images
- Lazy load sections with `AnimatedSection`
- Keep components small and focused
- Use Tailwind utilities instead of custom CSS
- Minimize external dependencies
- Test with DevTools Lighthouse

---

## 🚢 Deployment

### Vercel (Recommended)
```bash
vercel
```

### Self-hosted
```bash
npm run build
npm start
```

### Docker
```bash
docker build .
docker run -p 3000:3000 <image>
```

---

## 📞 Support Resources

- **PROJECT_DOCUMENTATION.md** - Full documentation
- **COMPONENT_GUIDE.md** - Detailed component reference
- **IMPLEMENTATION_SUMMARY.md** - Project overview

---

**Last Updated**: May 2026  
**Version**: 1.0.0  
**Status**: Production Ready ✅
