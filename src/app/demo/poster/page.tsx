"use client";

import Link from "next/link";
import { Button } from "@/components/ui";
import { PosterGenerator, PosterData } from "@/components/poster";

// Mock data for demo
const mockPosterData: PosterData = {
  petName: "Luna",
  species: "cat",
  breed: "Tabby Mix",
  age: "Young (2 years)",
  gender: "Female",
  location: "San Francisco, CA",
  description: "Luna is a sweet and playful tabby cat looking for her forever home. She loves to chase toys, curl up in sunny spots, and will purr the moment you pet her.",
  questionnaireUrl: "https://almosthome.app/q/abc123",
};

export default function PosterDemoPage() {
  return (
    <div className="min-h-screen bg-cream-100">
      {/* Header */}
      <header className="p-4 border-b-4 border-gray-600 flex justify-between items-center">
        <Link href="/" className="font-pixel text-xl text-gray-600 hover:text-pink-400">
          Almost Home
        </Link>
        <div className="flex items-center gap-4">
          <span className="font-body text-sm text-gray-500">Demo: Poster Generator</span>
          <Link href="/demo">
            <Button variant="ghost" size="sm">All Demos</Button>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="p-6 max-w-2xl mx-auto">
        <div className="mb-6">
          <h1 className="font-pixel text-2xl text-gray-600 mb-2">
            Generate Adoption Poster
          </h1>
          <p className="font-body text-gray-500">
            Create a shareable poster with a QR code that links to your questionnaire.
          </p>
        </div>

        <PosterGenerator data={mockPosterData} />
      </main>
    </div>
  );
}
