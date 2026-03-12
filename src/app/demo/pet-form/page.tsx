"use client";

import Link from "next/link";
import { Button } from "@/components/ui";
import { PetForm, PetFormData } from "@/components/pet";

export default function PetFormDemoPage() {
  const handleSubmit = (data: PetFormData) => {
    console.log("Pet form submitted:", data);
    alert(`Pet "${data.name}" created! (Check console for data)`);
  };

  return (
    <div className="min-h-screen bg-cream-100">
      {/* Header */}
      <header className="p-4 border-b-4 border-gray-600 flex justify-between items-center">
        <Link href="/" className="font-pixel text-xl text-gray-600 hover:text-pink-400">
          Almost Home
        </Link>
        <div className="flex items-center gap-4">
          <span className="font-body text-sm text-gray-500">Demo: Pet Form</span>
          <Link href="/demo">
            <Button variant="ghost" size="sm">All Demos</Button>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="p-6 max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="font-pixel text-2xl text-gray-600 mb-2">
            Publish a Pet
          </h1>
          <p className="font-body text-gray-500">
            Fill out the form to list a pet for adoption.
          </p>
        </div>

        <PetForm onSubmit={handleSubmit} />
      </main>
    </div>
  );
}
