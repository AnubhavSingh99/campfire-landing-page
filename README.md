# Campfire Landing Page

A landing page for Builder's Space Campfire meetup series.

## Tech Stack

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- Supabase

## Getting Started

Follow these steps:

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd campfire-landing-page

# Step 3: Install the necessary dependencies
bun install
# or
npm install

# Step 4: Set up environment variables
cp .env.example .env
# Add your Supabase credentials to .env

# Step 5: Start the development server
bun dev
# or
npm run dev
```

## Environment Variables

Create a `.env` file with:

```
VITE_SUPABASE_URL=your-project-url.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## Available Scripts

- `bun dev` / `npm run dev` - Start development server
- `bun build` / `npm run build` - Build for production
- `bun preview` / `npm run preview` - Preview production build
- `bun test` / `npm run test` - Run tests

## Project Structure

```
src/
├── components/     # React components
├── pages/         # Page components
├── lib/           # Utilities and configurations
└── hooks/         # Custom React hooks
```
