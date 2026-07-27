# Ramyaa Electro Gear Pvt. Ltd. - Website Setup Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Git (optional)

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

This will install all required packages including:
- Next.js 15
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- GSAP
- Lucide React
- better-sqlite3
- bcryptjs
- next-themes
- And other dependencies

### 2. Create Data Directory
```bash
mkdir data
```

The SQL database will be automatically created in the `data` directory when you first run the application.

### 3. Run Development Server
```bash
npm run dev
```

The website will be available at `http://localhost:3000`

### 4. Build for Production
```bash
npm run build
npm start
```

## Default Login Credentials
- **Username:** sagar
- **Password:** sagar

## Project Structure
```
ramyaa-electro-website/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Home page
│   │   ├── about/            # About page
│   │   ├── products/         # Products page
│   │   ├── plant/            # Plant & Machinery page
│   │   ├── gallery/          # Gallery page
│   │   ├── clients/          # Clients page
│   │   ├── contact/          # Contact page
│   │   ├── login/            # Login page
│   │   ├── api/              # API routes
│   │   │   └── auth/
│   │   │       └── login/    # Login API with SQL database
│   │   ├── layout.tsx        # Root layout
│   │   ├── globals.css       # Global styles
│   │   ├── manifest.ts       # PWA manifest
│   │   ├── robots.ts         # Robots.txt
│   │   └── sitemap.ts        # Sitemap
│   ├── components/
│   │   ├── layout/           # Layout components (Header, Footer)
│   │   └── ui/               # UI components (Button, Card, Input, etc.)
│   └── lib/
│       └── utils.ts          # Utility functions
├── public/
│   ├── images/               # Static images
│   ├── robots.txt            # Robots.txt
│   └── sitemap.xml           # Sitemap
├── data/                     # SQLite database (created automatically)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## Features Implemented

### Pages
- ✅ Home page with hero, highlights, products preview, statistics
- ✅ About page with history, mission, vision, timeline
- ✅ Products page with 20+ product categories
- ✅ Plant & Machinery page with equipment showcase
- ✅ Gallery page with masonry layout, filters, and lightbox
- ✅ Clients page with testimonials and categories
- ✅ Contact page with all addresses, maps, and forms
- ✅ Login page with SQL database integration

### Features
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark mode support
- ✅ Framer Motion animations
- ✅ GSAP scroll effects
- ✅ Premium UI with shadcn/ui components
- ✅ SEO optimization (meta tags, sitemap, robots.txt)
- ✅ SQL database for authentication
- ✅ Floating WhatsApp button
- ✅ Back to top button
- ✅ Sticky navigation
- ✅ Mega menu structure

### Brand Colors
- Primary Blue: #002B6B
- Primary Red: #E30613
- White: #FFFFFF
- Light Gray: #F7F8FA
- Dark Text: #222222
- Accent Gold: #FFC107

### Typography
- Headings: Poppins Bold
- Body: Inter
- Buttons: Montserrat

## Deployment

### Vercel Deployment
1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Manual Deployment
```bash
npm run build
npm start
```

## Database Setup
The SQLite database is automatically initialized on first run with the default user:
- Username: sagar
- Password: sagar

To add more users, you can modify the `src/app/api/auth/login/route.ts` file.

## Customization

### Brand Colors
Edit `tailwind.config.ts` to customize brand colors.

### Content
Edit page files in `src/app/` to customize content.

### Images
Place images in `public/` directory and reference them in components.

## Troubleshooting

### Module not found errors
Run `npm install` to install all dependencies.

### Database errors
Ensure the `data` directory exists and is writable.

### Build errors
Clear Next.js cache:
```bash
rm -rf .next
npm run build
```

## Support
For issues or questions, contact the development team.

## License
Proprietary - Ramyaa Electro Gear Pvt. Ltd.
