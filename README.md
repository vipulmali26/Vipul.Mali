# Vipul Mali — Premium Developer Portfolio

A production-grade, highly responsive personal developer portfolio website for **Vipul Mali**, an AI & Full-Stack Developer and third-year Information Technology engineering student at Shri Vile Parle Kelvani Mandal Institute of Technology (SVKM's IOT), Dhule.

Built with **React 18**, **Vite**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## 🌟 Key Features

- **Editorial & Modern Design System**: Custom dark/light mode palette (#0A0A0A dark / #FAFAFA light) with smooth theme transitions.
- **Dynamic Hero & Visual Architecture**:
  - Live animated eyebrow and headline reveal.
  - Interactive code matrix simulating developer environment and AI pipelines.
  - Smooth action triggers for work discovery and direct communication.
- **Authentic Impact Metrics**: Subtle Framer Motion counters highlighting real accomplishments without fabricated metrics.
- **Comprehensive Project Showcase & Case Study Experience**:
  - **AYURLEX**: AI-Powered Ayurveda IPR Research Platform (RAG, FastAPI, PostgreSQL, pgvector). Includes direct link to [GitHub](https://github.com/vipulmali26/Ayurlex).
  - **SIH Avinya**: Jharkhand Crowdsourcing & Innovation Platform (Smart India Hackathon initiative).
  - **Samanvay Portal**: Institutional Information & Collaboration Platform.
  - Interactive deep-dive modal featuring problem statements, solutions, architecture breakdown, and engineering workflows.
  - Expandable "Additional Technical Explorations" grid for ongoing research experiments.
- **Modern Animated Skill Matrix**: Categorized tech stack (AI/ML, Languages, Frontend, Backend, Database, Data Analytics, Tools) without arbitrary percentage bars.
- **Functional Contact Form with EmailJS**:
  - Full client-side validation (regex email check, message length).
  - Anti-spam honeypot mechanism.
  - Loading, success, error, and missing-configuration safety feedback.
- **Accessibility & Performance**:
  - Semantic HTML5 structure.
  - Respects `prefers-reduced-motion` settings.
  - Custom fluid cursor active on desktop, automatically disabled on touch devices.
  - Reading progress bar and mobile-responsive drawer navigation.

---

## 🛠️ Technology Stack

- **Framework**: [React 18](https://react.dev/)
- **Build Tool**: [Vite 5](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Email Service**: [@emailjs/browser](https://www.emailjs.com/)
- **Hosting Target**: [Vercel](https://vercel.com/)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- `npm` or `pnpm`

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   git clone https://github.com/vipulmali26/Ayurlex.git
   cd Portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

4. Start the local development server:
   ```bash
   npm run dev
   ```

---

## ✉️ EmailJS Configuration

To activate direct email delivery from the contact form:

1. Sign up for a free account at [EmailJS](https://www.emailjs.com/).
2. Create an **Email Service** (e.g., connected to your Gmail `vipulmhajan26@gmail.com`).
3. Create an **Email Template** with the following template variables:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{subject}}`
   - `{{message}}`
   - `{{to_name}}`
4. Copy your Service ID, Template ID, and Public Key into your `.env` file:
   ```env
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxxxxxx
   ```

> **Note**: If environment variables are missing, the contact form displays a helpful configuration notice with direct email links without fabricating a fake success state.

---

## 📦 Building for Production

Compile TypeScript and generate an optimized production bundle:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## 🌐 Deploying to Vercel

1. Push your code to your GitHub repository.
2. Visit [Vercel Dashboard](https://vercel.com/new).
3. Import the repository.
4. Set the build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Under **Environment Variables**, add:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
6. Click **Deploy**. The included `vercel.json` ensures full SPA routing and security headers.

---

## 📄 License & Attribution

Designed and built for **Vipul Mali**. Open for personal portfolio usage and educational adaptation.
