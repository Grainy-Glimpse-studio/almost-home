import Link from "next/link";
import { Button } from "@/components/ui";

export default function Home() {
  return (
    <div className="min-h-screen bg-cream-100">
      {/* Header */}
      <header className="p-4 flex justify-between items-center border-b-4 border-gray-600">
        <h1 className="font-pixel text-xl text-gray-600">Almost Home</h1>
        <nav className="flex gap-4">
          <Link href="/login">
            <Button variant="ghost" size="sm">Login</Button>
          </Link>
          <Link href="/register">
            <Button size="sm">Register</Button>
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="px-4 py-12">
        <div className="max-w-xl mx-auto">
          <div className="pixel-card text-center">
            {/* Pixel Art Placeholder */}
            <div className="mb-6 inline-block">
              <div className="w-24 h-24 bg-pink-200 border-4 border-gray-600 flex items-center justify-center">
                <span className="text-5xl">🐾</span>
              </div>
            </div>

            <h2 className="font-pixel text-2xl text-gray-600 mb-4">
              Find Your Perfect Pet Match
            </h2>

            <p className="font-body text-base text-gray-500 mb-8">
              A platform connecting pet rescuers with reliable adopters through
              customizable questionnaires with automated scoring.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/browse">
                <Button size="lg">Browse Pets</Button>
              </Link>
              <Link href="/register">
                <Button variant="secondary" size="lg">
                  I&apos;m a Rescuer
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="pixel-card text-center">
            <div className="text-4xl mb-3">📋</div>
            <h3 className="font-pixel text-sm text-gray-600 mb-2">
              Smart Questionnaires
            </h3>
            <p className="font-body text-sm text-gray-500">
              Create custom questionnaires to find the perfect match for your rescued pets.
            </p>
          </div>

          <div className="pixel-card text-center">
            <div className="text-4xl mb-3">⭐</div>
            <h3 className="font-pixel text-sm text-gray-600 mb-2">
              Auto Scoring
            </h3>
            <p className="font-body text-sm text-gray-500">
              Automated scoring helps you quickly identify the best adopter candidates.
            </p>
          </div>

          <div className="pixel-card text-center">
            <div className="text-4xl mb-3">📱</div>
            <h3 className="font-pixel text-sm text-gray-600 mb-2">
              QR Code Posters
            </h3>
            <p className="font-body text-sm text-gray-500">
              Generate shareable posters with QR codes for easy questionnaire access.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center border-t-4 border-gray-300">
        <p className="font-body text-sm text-gray-400">
          Made with 💖 for pets and their future families
        </p>
      </footer>
    </div>
  );
}
