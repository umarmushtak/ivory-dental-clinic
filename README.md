# IVORY Dental Clinic — Web Application & AI Clinical Concierge

A high-performance, responsive luxury dental clinic web platform built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**. Includes an interactive multi-lingual AI Concierge chatbot, dynamic appointment booking workflow, and an admin management dashboard.

---

## 🚀 Key Features

- **Luxury Aesthetic & Responsive Design**: Custom dark-gold glassmorphic UI tailored for high-end aesthetic dental care.
- **AI Clinical Concierge Chatbot**:
  - 100% accurate clinic information (treatments, pricing, specialists, hours, address).
  - Multi-lingual keyword & intent parsing (supports English and natural Roman Urdu queries).
  - Multi-turn interactive booking flow inside chat with live confirmation codes.
  - Text-to-speech output and Web Speech API integration.
- **Interactive Booking System**: Direct appointment reservation with specialist selection, date/time pickers, and real-time state synchronization via localStorage.
- **Clinical Admin Dashboard**: Management interface (`/admin`) for viewing, filtering, and updating appointment statuses (`Confirmed`, `Pending`, `Completed`, `Cancelled`).
- **Interactive Before & After Results Slider**: Comparison showcase for Porcelain Veneers, Implants, and Aligners.
- **Full Offline State Persistence**: Storage helper fallback utilizing LocalStorage with mock seed data for seamless demonstration.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.react.dev/)
- **Package Manager**: `pnpm` / `npm`

---

## 📁 Project Structure

```text
├── app/
│   ├── admin/               # Admin dashboard routes
│   ├── globals.css          # Design tokens, custom utility classes, dark theme setup
│   ├── layout.tsx           # Main root layout
│   └── page.tsx             # Homepage assembling all clinic sections
├── components/
│   ├── booking-modal.tsx    # Standalone interactive booking modal
│   ├── chatbot.tsx          # AI Concierge floating assistant & dialog modal
│   ├── hero.tsx             # Main hero section with CTA buttons
│   ├── services.tsx         # Dental procedures grid with detailed pricing
│   ├── specialists.tsx      # Team members & doctor bios
│   ├── results.tsx          # Before & after patient transformations
│   ├── technology.tsx       # Equipment & Swiss micro-precision highlights
│   └── site-header.tsx      # Fixed luxury navigation header
├── lib/
│   ├── storage.ts           # Persistent storage layer for appointments & services
│   └── utils.ts             # Tailwind class merger utilities
└── public/
    └── images/              # Optimized clinic assets, doctor avatars & procedure previews
```

---

## ⚙️ Getting Started

### Prerequisites

Ensure you have **Node.js (v18+)** and **pnpm** (or npm) installed.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/ivory-dental-clinic.git
   cd ivory-dental-clinic
   ```

2. Install dependencies:
   ```bash
   pnpm install
   # or
   npm install
   ```

3. Run the development server:
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔒 Admin Access

To access the administrative appointments manager, navigate to `/admin` in your browser. From there you can view existing bookings, filter by status or service, and approve/cancel requests.

---

## 🧪 Production Build

To test the production build locally:

```bash
pnpm build
pnpm start
```

---

## 📄 License

This project is licensed under the MIT License.
