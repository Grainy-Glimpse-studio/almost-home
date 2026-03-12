"use client";

import { useState } from "react";
import { Card, CardContent, Button, Badge, Select } from "@/components/ui";

// Mock data for demonstration
const mockPets = [
  {
    id: "1",
    name: "Luna",
    species: "cat",
    breed: "Tabby",
    age: "young",
    gender: "female",
    location: "San Francisco, CA",
    description: "A sweet and playful tabby cat looking for her forever home. Luna loves to chase toys and curl up in sunny spots.",
    photos: ["/placeholder-cat.jpg"],
    status: "available",
  },
  {
    id: "2",
    name: "Max",
    species: "dog",
    breed: "Golden Retriever",
    age: "adult",
    gender: "male",
    location: "Los Angeles, CA",
    description: "Friendly and loyal companion. Max is great with kids and other dogs. He loves long walks and playing fetch.",
    photos: ["/placeholder-dog.jpg"],
    status: "available",
  },
  {
    id: "3",
    name: "Whiskers",
    species: "cat",
    breed: "Persian",
    age: "senior",
    gender: "male",
    location: "Seattle, WA",
    description: "A gentle senior cat who enjoys quiet afternoons and gentle pets. Perfect for a calm household.",
    photos: ["/placeholder-cat.jpg"],
    status: "available",
  },
];

export default function BrowsePage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [species, setSpecies] = useState("");
  const [age, setAge] = useState("");

  const currentPet = mockPets[currentIndex];

  const handleLike = () => {
    // TODO: Save like to database
    console.log("Liked:", currentPet.name);
    goToNext();
  };

  const handleSkip = () => {
    console.log("Skipped:", currentPet.name);
    goToNext();
  };

  const goToNext = () => {
    if (currentIndex < mockPets.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0); // Loop back for demo
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      {/* Filters */}
      <div className="mb-8 flex gap-4 flex-wrap">
        <Select
          options={[
            { value: "dog", label: "Dogs" },
            { value: "cat", label: "Cats" },
            { value: "other", label: "Other" },
          ]}
          placeholder="All Species"
          value={species}
          onChange={(e) => setSpecies(e.target.value)}
          className="w-40"
        />
        <Select
          options={[
            { value: "puppy", label: "Puppy/Kitten" },
            { value: "young", label: "Young" },
            { value: "adult", label: "Adult" },
            { value: "senior", label: "Senior" },
          ]}
          placeholder="Any Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="w-40"
        />
      </div>

      {/* Pet Card */}
      {currentPet && (
        <Card className="overflow-hidden">
          {/* Photo placeholder */}
          <div className="aspect-square bg-pink-100 border-b-4 border-gray-600 flex items-center justify-center">
            <span className="text-8xl">
              {currentPet.species === "dog" ? "🐕" : "🐈"}
            </span>
          </div>

          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="font-pixel text-2xl text-gray-600">{currentPet.name}</h2>
                <p className="font-body text-gray-500">
                  {currentPet.breed} • {currentPet.age}
                </p>
              </div>
              <Badge variant={currentPet.gender === "female" ? "info" : "default"}>
                {currentPet.gender}
              </Badge>
            </div>

            <p className="font-body text-gray-600 mb-4">
              {currentPet.description}
            </p>

            <p className="font-body text-sm text-gray-400 mb-6">
              📍 {currentPet.location}
            </p>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                variant="ghost"
                size="lg"
                onClick={handleSkip}
                className="flex-1"
              >
                Skip
              </Button>
              <Button
                size="lg"
                onClick={handleLike}
                className="flex-1"
              >
                ❤️ Like
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Progress indicator */}
      <div className="mt-6 text-center">
        <p className="font-body text-sm text-gray-400">
          {currentIndex + 1} of {mockPets.length} pets
        </p>
      </div>
    </div>
  );
}
