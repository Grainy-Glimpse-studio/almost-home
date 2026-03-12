# Almost Home - Development Guide

## Project Overview

**Almost Home** is a web application that helps individual pet rescuers find reliable adopters through customizable questionnaires with automated scoring.

Core value: The questionnaire system with scoring logic, not a social platform.

---

## Design System: Pixel Art Style

### Philosophy
Full pixel art aesthetic with a cute, warm personality. The UI should feel like a cozy indie game about helping pets find homes.

### Color Palette

```css
:root {
  /* Primary - Warm Cream */
  --cream-100: #FFF8F0;
  --cream-200: #FFE8D6;
  --cream-300: #FFDCC4;

  /* Accent - Soft Pink */
  --pink-100: #FFE5EC;
  --pink-200: #FFBDCB;
  --pink-300: #FF9CAD;
  --pink-400: #E87A90;

  /* Secondary - Sky Blue */
  --blue-100: #E8F4F8;
  --blue-200: #B8E0EC;
  --blue-300: #7FC8DC;
  --blue-400: #5BAFC4;

  /* Tertiary - Mint Green */
  --mint-100: #E8F5E9;
  --mint-200: #C8E6C9;
  --mint-300: #A5D6A7;
  --mint-400: #81C784;

  /* Neutral - Warm Gray */
  --gray-100: #FAF8F5;
  --gray-200: #E8E4DF;
  --gray-300: #C4BEB5;
  --gray-400: #8C857A;
  --gray-500: #5C574F;
  --gray-600: #3D3A35;

  /* Semantic */
  --success: #81C784;
  --warning: #FFD07A;
  --error: #E87A7A;
  --match: #FF9CAD; /* For match celebrations */
}
```

### Typography

**Pixel Fonts (for headings, buttons, UI elements):**
- Primary: `"Silkscreen"` - clean, readable pixel font
- Alternative: `"VT323"` - slightly more retro

**Readable Font (for body text, questionnaires):**
- `"Nunito"` - rounded, friendly, pairs well with pixel aesthetic

```css
/* Font stack */
--font-pixel: "Silkscreen", "VT323", monospace;
--font-body: "Nunito", system-ui, sans-serif;
```

### Pixel Border Style

```css
/* Classic pixel border using box-shadow */
.pixel-border {
  border: 4px solid var(--gray-600);
  box-shadow:
    4px 0 0 0 var(--gray-600),
    -4px 0 0 0 var(--gray-600),
    0 4px 0 0 var(--gray-600),
    0 -4px 0 0 var(--gray-600);
}

/* Inset pixel border */
.pixel-border-inset {
  box-shadow:
    inset 4px 4px 0 0 var(--gray-400),
    inset -4px -4px 0 0 var(--gray-200);
}
```

### Button Styles

```css
.pixel-button {
  font-family: var(--font-pixel);
  padding: 12px 24px;
  background: var(--pink-300);
  border: none;
  box-shadow:
    4px 4px 0 0 var(--gray-600),
    inset -4px -4px 0 0 var(--pink-400),
    inset 4px 4px 0 0 var(--pink-200);
  cursor: pointer;
  transition: transform 0.1s;
}

.pixel-button:hover {
  transform: translate(-2px, -2px);
  box-shadow:
    6px 6px 0 0 var(--gray-600),
    inset -4px -4px 0 0 var(--pink-400),
    inset 4px 4px 0 0 var(--pink-200);
}

.pixel-button:active {
  transform: translate(2px, 2px);
  box-shadow:
    2px 2px 0 0 var(--gray-600),
    inset -4px -4px 0 0 var(--pink-400),
    inset 4px 4px 0 0 var(--pink-200);
}
```

### Card Style

```css
.pixel-card {
  background: var(--cream-100);
  padding: 16px;
  box-shadow:
    8px 8px 0 0 var(--gray-600),
    inset -4px -4px 0 0 var(--cream-300),
    inset 4px 4px 0 0 white;
}
```

### Icons
- Use pixel art icons (create custom or use pixel icon libraries)
- Consistent 16x16 or 32x32 base size
- Scale with `image-rendering: pixelated`

```css
.pixel-icon {
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
```

### Animations
Use CSS `steps()` for authentic pixel animation feel:

```css
@keyframes pixel-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.bounce {
  animation: pixel-bounce 0.5s steps(4) infinite;
}
```

### Spacing System
Use multiples of 4px (pixel grid friendly):
- `4px` - xs
- `8px` - sm
- `16px` - md
- `24px` - lg
- `32px` - xl
- `48px` - 2xl

### Special Elements

**Match Celebration:**
```
Confetti should be pixel-art style
Use step animation for falling effect
Heart particles in pixel style
```

**Progress Bars:**
```css
.pixel-progress {
  height: 16px;
  background: var(--gray-200);
  box-shadow: inset 4px 4px 0 0 var(--gray-300);
}

.pixel-progress-fill {
  height: 100%;
  background: linear-gradient(
    to bottom,
    var(--mint-300) 0%,
    var(--mint-400) 50%,
    var(--mint-300) 100%
  );
}
```

### Decorative Elements
- Small pixel pets as mascots/illustrations
- Pixel hearts, stars, paw prints as decorations
- Pixel speech bubbles for tips/hints
- Dashed pixel borders for drag-drop zones

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth (email verification) |
| Realtime | Supabase Realtime (for match notifications) |
| Poster Generation | html2canvas + qrcode.js |
| Deployment | Vercel (recommended) |

---

## Project Structure

```
almost-home/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── register/
│   ├── (main)/
│   │   ├── browse/          # Tinder-style pet browsing
│   │   ├── pet/[id]/        # Pet detail + questionnaire
│   │   └── dashboard/       # Personal dashboard
│   │       ├── adopter/     # Adopter view
│   │       └── rescuer/     # Rescuer view
│   ├── q/[id]/              # Public questionnaire (QR code entry)
│   ├── api/
│   └── layout.tsx
├── components/
│   ├── ui/                  # Base UI components
│   ├── pet/                 # Pet-related components
│   ├── questionnaire/       # Questionnaire builder & renderer
│   ├── report/              # Report display components
│   └── poster/              # Poster generation
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── types.ts
│   ├── scoring.ts           # Scoring logic
│   └── utils.ts
├── hooks/
├── types/
└── public/
```

---

## Key Design Decisions

### 1. Questionnaire Storage
Questions stored as JSONB in database for flexibility:

```typescript
interface Question {
  id: string;
  category: 'housing' | 'family' | 'experience' | 'time' | 'financial' | 'commitment';
  questionText: string;
  type: 'yes_no' | 'rating' | 'text' | 'attachment';
  preferredAnswer?: boolean;        // For yes_no
  direction?: 'higher' | 'lower';   // For rating
  weight: 'normal' | 'important' | 'hard_requirement';
  order: number;
}
```

### 2. Scoring Logic

```typescript
// Weight values
const WEIGHTS = {
  normal: { correct: 1, wrong: 0 },
  important: { correct: 2, wrong: -1 },
  hard_requirement: { correct: 0, wrong: 'NO_MATCH' }
};

// Yes/No scoring
function scoreYesNo(answer: boolean, preferredAnswer: boolean, weight: Weight) {
  const isCorrect = answer === preferredAnswer;
  if (weight === 'hard_requirement' && !isCorrect) {
    return { score: 0, hardFail: true };
  }
  return {
    score: isCorrect ? WEIGHTS[weight].correct : WEIGHTS[weight].wrong,
    hardFail: false
  };
}

// Rating scoring (1-5)
function scoreRating(answer: number, direction: 'higher' | 'lower', weight: Weight) {
  // Normalize to 0-1 scale
  const normalized = direction === 'higher'
    ? (answer - 1) / 4
    : (5 - answer) / 4;

  // Apply weight multiplier
  const multiplier = weight === 'important' ? 2 : 1;
  return { score: normalized * multiplier, hardFail: false };
}
```

### 3. Hard Requirements from Pet
Pet special requirements create automatic hard-fail conditions:

```typescript
interface PetRequirements {
  needsYard?: boolean;
  needsQuietEnvironment?: boolean;
  noYoungChildren?: boolean;
  noOtherPets?: boolean;
  needsOtherPets?: boolean;
  needsExperiencedOwner?: boolean;
  // ... etc
}
```

When applicant's answers conflict with these, mark as NO_MATCH regardless of questionnaire answers.

### 4. Two Entry Points for Questionnaire

| Entry | Auth Required | Contact Required |
|-------|---------------|------------------|
| `/pet/[id]` (in-app) | Yes (logged in) | Optional until match |
| `/q/[id]` (QR code) | No | Yes (must provide) |

---

## Database Schema

### users
- Handled by Supabase Auth
- Extended with `profiles` table for additional info

### profiles
```sql
create table profiles (
  id uuid references auth.users primary key,
  display_name text,
  avatar_url text,
  created_at timestamp with time zone default now()
);
```

### pets
```sql
create table pets (
  id uuid primary key default gen_random_uuid(),
  rescuer_id uuid references profiles(id) not null,
  name text not null,
  species text not null, -- 'dog', 'cat', 'other'
  breed text,
  age text, -- 'puppy', 'young', 'adult', 'senior'
  gender text, -- 'male', 'female', 'unknown'
  location text,
  description text,
  photos text[], -- array of URLs
  special_requirements jsonb default '{}',
  status text default 'available', -- 'available', 'pending', 'adopted'
  created_at timestamp with time zone default now()
);
```

### questionnaires
```sql
create table questionnaires (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid references pets(id) not null,
  rescuer_id uuid references profiles(id) not null,
  questions jsonb not null default '[]',
  created_at timestamp with time zone default now()
);
```

### applications
```sql
create table applications (
  id uuid primary key default gen_random_uuid(),
  questionnaire_id uuid references questionnaires(id) not null,
  pet_id uuid references pets(id) not null,
  applicant_id uuid references profiles(id), -- null for external users
  contact_type text, -- 'email', 'wechat', 'phone'
  contact_value text,
  answers jsonb not null,
  category_scores jsonb, -- scores by category
  total_score numeric,
  hard_requirements_met boolean default true,
  hard_fail_reasons text[],
  status text default 'pending', -- 'pending', 'matched', 'rejected'
  submitted_at timestamp with time zone default now()
);
```

### likes
```sql
create table likes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) not null,
  pet_id uuid references pets(id) not null,
  created_at timestamp with time zone default now(),
  unique(user_id, pet_id)
);
```

### matches
```sql
create table matches (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid references pets(id) not null,
  application_id uuid references applications(id) not null,
  rescuer_id uuid references profiles(id) not null,
  adopter_id uuid references profiles(id), -- null for external
  adopter_contact jsonb,
  created_at timestamp with time zone default now()
);
```

---

## Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Files/Folders | kebab-case | `questionnaire-builder.tsx` |
| Components | PascalCase | `QuestionnaireBuilder` |
| Functions | camelCase | `calculateScore` |
| Constants | SCREAMING_SNAKE | `MAX_QUESTIONS` |
| Types/Interfaces | PascalCase | `QuestionType` |
| Database tables | snake_case | `special_requirements` |

---

## Component Guidelines

### UI Components
- Keep components small and focused
- Use composition over prop drilling
- Tailwind for styling, no CSS modules

### Forms
- Use React Hook Form for complex forms (questionnaire builder)
- Zod for validation

### State Management
- React Context for auth state
- Server components where possible
- Client components only when needed (interactivity)

---

## Git Workflow

### Commit Author
```
GrainyGlimpse <grainyglimpsestudio@gmail.com>
```

### Branch Naming
- `feature/questionnaire-builder`
- `fix/scoring-calculation`
- `refactor/dashboard-layout`

### Commit Messages
- Use imperative mood: "Add questionnaire builder" not "Added"
- Keep first line under 72 characters

---

## Environment Variables

```env
# .env.local
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

---

## Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run linting
npm run lint
```

---

## Key Files to Know

| File | Purpose |
|------|---------|
| `lib/scoring.ts` | Core scoring logic |
| `components/questionnaire/builder.tsx` | Questionnaire creation UI |
| `components/questionnaire/renderer.tsx` | Questionnaire filling UI |
| `components/report/report-card.tsx` | Application report display |
| `components/poster/generator.tsx` | Poster generation with QR |
| `app/q/[id]/page.tsx` | Public questionnaire entry |

---

## TODOs & Notes

- [ ] Decide max questions limit (suggested: 20)
- [ ] Consider adding "report user" feature
- [ ] Mobile-first design for questionnaire filling (most users scan QR on phone)
- [ ] Consider PWA for better mobile experience
