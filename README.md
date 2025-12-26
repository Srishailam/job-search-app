# JobFinder - Job Search Web App

A modern, responsive job search web application built with Next.js 16 and React 19, featuring a clean minimal design.

## Features

- **Smart Search** - Search jobs by skills with real-time suggestions
- **Advanced Filters** - Filter by seniority, location, job type, and remote options
- **Infinite Scroll** - Seamlessly browse through thousands of job listings
- **2-Column Layout** - Fixed filters sidebar with scrollable job cards
- **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- **Dark/Light Mode** - Toggle between themes
- **Bookmarks** - Save your favorite jobs (persisted in localStorage)

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Font**: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)
- **API**: [EchoJobs API](https://echojobs.io)

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. Navigate to the project:

```bash
cd job-search-app
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
job-search-app/
├── app/                    # Next.js App Router pages
│   ├── api/jobs/          # API route for proxying EchoJobs
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # Base UI components
│   ├── Header.tsx        # App header
│   ├── SearchBar.tsx     # Search input with suggestions
│   ├── FilterPanel.tsx   # Filter sidebar
│   ├── JobCard.tsx       # Job listing card
│   ├── JobList.tsx       # Grid of job cards with infinite scroll
│   └── JobDetailModal.tsx # Job details modal
├── contexts/             # React Context providers
│   ├── SearchContext.tsx # Search state & infinite scroll
│   ├── BookmarkContext.tsx # Saved jobs
│   └── ThemeContext.tsx  # Dark/light mode
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
└── types/                # TypeScript interfaces
```

## Design

### Minimal & Clean Aesthetic

- Clean white backgrounds with subtle gray accents
- Soft shadows instead of heavy effects
- Generous white space for breathing room
- Crisp typography with Plus Jakarta Sans
- Subtle hover states and clean borders

### Color Palette

| Element    | Light Mode | Dark Mode |
| ---------- | ---------- | --------- |
| Background | #ffffff    | #0f172a   |
| Surface    | #f9fafb    | #1e293b   |
| Border     | #e5e7eb    | #334155   |
| Primary    | #6366f1    | #818cf8   |
| Text       | #111827    | #f1f5f9   |

### Layout

- **2-Column Layout**: Fixed 280px filter sidebar, flexible job card grid
- **Infinite Scroll**: Automatically loads more jobs as you scroll
- **Responsive**: Filters collapse to drawer on mobile

## Scripts

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

## License

MIT License
