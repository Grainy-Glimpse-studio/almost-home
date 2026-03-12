# Almost Home

A web application that helps individual pet rescuers find reliable adopters through customizable questionnaires with automated scoring.

## Features

- **Smart Questionnaires**: Create custom questionnaires to find the perfect match for your rescued pets
- **Auto Scoring**: Automated scoring helps quickly identify the best adopter candidates
- **QR Code Posters**: Generate shareable posters with QR codes for easy questionnaire access
- **Pixel Art UI**: Cute, warm pixel art aesthetic

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth (email verification)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account

### Installation

1. Install dependencies:

```bash
npm install
```

2. Set up environment variables:

```bash
cp .env.local.example .env.local
```

Then edit `.env.local` with your Supabase credentials.

3. Set up the database:

- Create a new Supabase project at [supabase.com](https://supabase.com)
- Go to the SQL Editor and run the contents of `supabase/schema.sql`
- Copy your project URL and anon key to `.env.local`

4. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Auth pages (login, register)
│   ├── (main)/            # Main app pages (browse, dashboard, pet details)
│   └── q/[id]/            # Public questionnaire (QR code entry)
├── components/
│   ├── ui/                # Base pixel-style UI components
│   ├── pet/               # Pet-related components
│   ├── questionnaire/     # Questionnaire builder & renderer
│   ├── report/            # Report display components
│   └── poster/            # Poster generation
├── lib/
│   ├── supabase/          # Supabase client & types
│   ├── scoring.ts         # Scoring logic
│   └── utils.ts           # Utility functions
├── hooks/                  # Custom React hooks
└── types/                  # TypeScript types
```

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## License

MIT
