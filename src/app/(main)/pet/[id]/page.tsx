"use client";

import { use } from "react";
import Link from "next/link";
import { Card, CardContent, Button, Badge } from "@/components/ui";

// Mock data for demonstration
const mockPet = {
  id: "1",
  name: "Luna",
  species: "cat",
  breed: "Tabby",
  age: "young",
  gender: "female",
  location: "San Francisco, CA",
  description: "A sweet and playful tabby cat looking for her forever home. Luna loves to chase toys and curl up in sunny spots. She gets along well with other cats but would prefer a home without dogs.",
  photos: ["/placeholder-cat.jpg"],
  status: "available",
  specialRequirements: {
    noYoungChildren: true,
    noOtherPets: false,
    needsYard: false,
  },
  rescuer: {
    displayName: "Happy Paws Rescue",
  },
};

export default function PetDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  // TODO: Fetch pet data from Supabase
  const pet = mockPet;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Photo */}
        <Card className="overflow-hidden">
          <div className="aspect-square bg-pink-100 flex items-center justify-center">
            <span className="text-9xl">
              {pet.species === "dog" ? "🐕" : "🐈"}
            </span>
          </div>
        </Card>

        {/* Info */}
        <div className="flex flex-col gap-6">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <h1 className="font-pixel text-3xl text-gray-600">{pet.name}</h1>
              <Badge variant={pet.gender === "female" ? "info" : "default"}>
                {pet.gender}
              </Badge>
            </div>
            <p className="font-body text-lg text-gray-500">
              {pet.breed} • {pet.age}
            </p>
            <p className="font-body text-sm text-gray-400 mt-1">
              📍 {pet.location}
            </p>
          </div>

          <Card>
            <CardContent>
              <h2 className="font-pixel text-sm text-gray-600 mb-2">About</h2>
              <p className="font-body text-gray-600">
                {pet.description}
              </p>
            </CardContent>
          </Card>

          {/* Special Requirements */}
          {Object.values(pet.specialRequirements).some(Boolean) && (
            <Card>
              <CardContent>
                <h2 className="font-pixel text-sm text-gray-600 mb-2">
                  Special Requirements
                </h2>
                <ul className="space-y-2">
                  {pet.specialRequirements.noYoungChildren && (
                    <li className="font-body text-sm text-gray-600 flex items-center gap-2">
                      <span className="text-warning">⚠️</span>
                      No young children
                    </li>
                  )}
                  {pet.specialRequirements.noOtherPets && (
                    <li className="font-body text-sm text-gray-600 flex items-center gap-2">
                      <span className="text-warning">⚠️</span>
                      Only pet in household
                    </li>
                  )}
                  {pet.specialRequirements.needsYard && (
                    <li className="font-body text-sm text-gray-600 flex items-center gap-2">
                      <span className="text-warning">⚠️</span>
                      Needs a yard
                    </li>
                  )}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Rescuer info */}
          <p className="font-body text-sm text-gray-400">
            Listed by: {pet.rescuer.displayName}
          </p>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Link href={`/pet/${id}/apply`} className="flex-1">
              <Button size="lg" className="w-full">
                Apply to Adopt
              </Button>
            </Link>
            <Button variant="secondary" size="lg">
              ❤️
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
