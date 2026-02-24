# 🎓 MathLessons - Interaktiv Matematiklæring for Børn

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**MathLessons** er en interaktiv webapplikation designet til at hjælpe danske børn i 1.-5. klasse (6-11 år) med at lære matematik gennem engagerende, legende øvelser og visuelle læringsværktøjer.

**Language / Sprog:** Danish (Dansk)
**Design Philosophy:** Nordic design principles - simplicity, functionality, and child-centered learning

🌐 **Live Demo:** [Coming Soon]  
📦 **Repository:** [https://github.com/houlberg-itera/MathLessons](https://github.com/houlberg-itera/MathLessons)

---

## ✨ Features

### 🎯 Core Features
- **Grade-Specific Content** - Tailored lessons for grades 1-5
- **Interactive Exercises** - Multiple choice, fill-in-the-blank, drag-and-drop, and more
- **Progress Tracking** - Monitor learning progress with detailed analytics
- **Gamification** - Points, stars, badges, and achievements to motivate learning
- **Beautiful UI** - Colorful, child-friendly design with grade-specific themes
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile

### 🎨 Design Highlights
- Grade-specific color schemes for visual distinction
- Custom fonts optimized for young learners (Fredoka, Quicksand, Comic Neue)
- Smooth animations and transitions with Framer Motion
- Accessibility-first approach (WCAG AA compliant)

### 🚀 Upcoming Features
- User authentication and profiles
- Parent/Teacher dashboard
- Adaptive learning algorithms
- Printable worksheets
- Social learning features
- Offline mode (PWA)

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** Custom components + Radix UI primitives
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)

### State Management
- **Client State:** [Zustand](https://zustand-demo.pmnd.rs/)
- **Form State:** [React Hook Form](https://react-hook-form.com/)
- **Validation:** [Zod](https://zod.dev/)

### Backend (Planned)
- **Database:** PostgreSQL via [Supabase](https://supabase.com/)
- **Authentication:** NextAuth.js / Supabase Auth
- **Storage:** Supabase Storage

### Development Tools
- **Linting:** ESLint
- **Formatting:** Prettier with Tailwind plugin
- **Type Checking:** TypeScript strict mode

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18.x or higher
- **npm** or **yarn** or **pnpm**
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/houlberg-itera/MathLessons.git
   cd MathLessons
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your configuration:
   ```env
   NEXT_PUBLIC_APP_NAME=MathLessons
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   # Add Supabase credentials when ready
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
MathLessons/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── grade/                # Grade-specific pages
│   │   │   └── [grade]/          # Dynamic grade routes
│   │   ├── grade-select/         # Grade selection page
│   │   ├── layout.tsx            # Root layout
│   │   ├── page.tsx              # Landing page
│   │   └── globals.css           # Global styles
│   ├── components/               # React components
│   │   ├── ui/                   # Base UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── ProgressBar.tsx
│   │   ├── exercises/            # Exercise components (coming soon)
│   │   └── layout/               # Layout components (coming soon)
│   ├── lib/                      # Utilities and helpers
│   │   ├── utils.ts              # Utility functions
│   │   └── constants.ts          # App constants
│   └── types/                    # TypeScript definitions
│       └── index.ts              # Type exports
├── public/                       # Static assets
│   ├── images/                   # Images
│   └── sounds/                   # Sound effects (coming soon)
├── DESIGN_SPEC.md                # Design specification
├── PROJECT_PLAN.md               # Project architecture
└── README.md                     # This file
```

---

## 🎨 Design System

### Color Palette

Each grade has a unique color scheme:

- **Grade 1:** Bubblegum Pink & Sunshine Yellow (Playful Pastels)
- **Grade 2:** Seafoam Green & Golden Yellow (Nature Bright)
- **Grade 3:** Vivid Purple & Bright Orange (Vibrant Explorer)
- **Grade 4:** Turquoise & Sky Blue (Ocean Adventure)
- **Grade 5:** Deep Purple & Electric Cyan (Galaxy Champion)

### Typography

- **Display/Headings:** Fredoka (rounded, friendly)
- **Body Text:** Quicksand (readable, approachable)
- **Math/Exercise:** Comic Neue (clear, distinct numbers)
- **Numbers:** Nunito (bold, easy to read)

For complete design specifications, see [DESIGN_SPEC.md](DESIGN_SPEC.md).

---

## 🏗️ Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Type checking
npm run type-check
```

### Code Style

This project uses:
- **ESLint** for code linting
- **Prettier** for code formatting (with Tailwind CSS plugin)
- **TypeScript** strict mode for type safety

### Component Guidelines

1. Use functional components with TypeScript
2. Leverage server components when possible (Next.js App Router)
3. Use client components (`'use client'`) only when needed for interactivity
4. Follow the established naming conventions
5. Keep components focused and reusable
6. Use Tailwind CSS for styling
7. Ensure accessibility (ARIA labels, keyboard navigation)

---

## 📚 Documentation

- **[Design Specification](DESIGN_SPEC.md)** - Complete UI/UX design guide
- **[Project Plan](PROJECT_PLAN.md)** - Architecture and implementation roadmap

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Contribution Guidelines

- Follow the existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting PR

---

## 🐛 Bug Reports

Found a bug? Please open an issue with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Browser/device information

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Google Fonts** for beautiful, free typography
- **Lucide** for clean, consistent icons
- **Vercel** for Next.js framework and hosting
- **Tailwind Labs** for Tailwind CSS
- All the amazing open-source libraries that power this project

---

## 📧 Contact

**Project Maintainer:** MathLessons Team  
**Repository:** [https://github.com/houlberg-itera/MathLessons](https://github.com/houlberg-itera/MathLessons)

---

## 🗺️ Roadmap

### Phase 1: MVP (Current)
- ✅ Project structure and configuration
- ✅ Landing page and grade selection
- ✅ Basic lesson and exercise pages
- ✅ UI component library
- 🚧 User authentication
- 🚧 Database integration

### Phase 2: Enhanced Features
- ⏳ Advanced exercise types
- ⏳ Progress tracking and analytics
- ⏳ Achievement system
- ⏳ Parent dashboard

### Phase 3: Advanced Features
- ⏳ Adaptive learning algorithms
- ⏳ Teacher portal
- ⏳ Offline mode (PWA)
- ⏳ Social features

---

<div align="center">

**Made with ❤️ for young learners**

[⬆ Back to Top](#-mathlessons---interactive-math-learning-for-kids)

</div>
