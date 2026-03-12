"use client";

import { useState } from "react";
import { Button, Input, Textarea, Select, Checkbox, Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

export interface PetFormData {
  name: string;
  species: "dog" | "cat" | "other";
  breed: string;
  age: "puppy" | "young" | "adult" | "senior";
  gender: "male" | "female" | "unknown";
  location: string;
  description: string;
  photos: File[];
  specialRequirements: {
    needsYard: boolean;
    needsQuietEnvironment: boolean;
    noYoungChildren: boolean;
    noOtherPets: boolean;
    needsOtherPets: boolean;
    needsExperiencedOwner: boolean;
  };
}

interface PetFormProps {
  initialData?: Partial<PetFormData>;
  onSubmit?: (data: PetFormData) => void;
}

const defaultFormData: PetFormData = {
  name: "",
  species: "dog",
  breed: "",
  age: "adult",
  gender: "unknown",
  location: "",
  description: "",
  photos: [],
  specialRequirements: {
    needsYard: false,
    needsQuietEnvironment: false,
    noYoungChildren: false,
    noOtherPets: false,
    needsOtherPets: false,
    needsExperiencedOwner: false,
  },
};

export function PetForm({ initialData, onSubmit }: PetFormProps) {
  const [formData, setFormData] = useState<PetFormData>({
    ...defaultFormData,
    ...initialData,
  });
  const [photoPreviewUrls, setPhotoPreviewUrls] = useState<string[]>([]);

  const updateField = <K extends keyof PetFormData>(field: K, value: PetFormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updateRequirement = (key: keyof PetFormData["specialRequirements"], value: boolean) => {
    setFormData((prev) => ({
      ...prev,
      specialRequirements: { ...prev.specialRequirements, [key]: value },
    }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length + formData.photos.length > 6) {
      alert("Maximum 6 photos allowed");
      return;
    }

    const newPhotos = [...formData.photos, ...files].slice(0, 6);
    setFormData((prev) => ({ ...prev, photos: newPhotos }));

    // Generate preview URLs
    const newUrls = files.map((file) => URL.createObjectURL(file));
    setPhotoPreviewUrls((prev) => [...prev, ...newUrls].slice(0, 6));
  };

  const removePhoto = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index),
    }));
    setPhotoPreviewUrls((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Pet Name"
              placeholder="e.g., Luna"
              value={formData.name}
              onChange={(e) => updateField("name", e.target.value)}
              required
            />
            <Select
              label="Species"
              options={[
                { value: "dog", label: "🐕 Dog" },
                { value: "cat", label: "🐈 Cat" },
                { value: "other", label: "🐾 Other" },
              ]}
              value={formData.species}
              onChange={(e) => updateField("species", e.target.value as PetFormData["species"])}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Breed"
              placeholder="e.g., Golden Retriever"
              value={formData.breed}
              onChange={(e) => updateField("breed", e.target.value)}
            />
            <Select
              label="Age"
              options={[
                { value: "puppy", label: "Puppy/Kitten" },
                { value: "young", label: "Young (1-3 years)" },
                { value: "adult", label: "Adult (3-7 years)" },
                { value: "senior", label: "Senior (7+ years)" },
              ]}
              value={formData.age}
              onChange={(e) => updateField("age", e.target.value as PetFormData["age"])}
            />
            <Select
              label="Gender"
              options={[
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },
                { value: "unknown", label: "Unknown" },
              ]}
              value={formData.gender}
              onChange={(e) => updateField("gender", e.target.value as PetFormData["gender"])}
            />
          </div>

          <Input
            label="Location"
            placeholder="e.g., San Francisco, CA"
            value={formData.location}
            onChange={(e) => updateField("location", e.target.value)}
          />

          <Textarea
            label="Description"
            placeholder="Tell potential adopters about this pet's personality, habits, and what makes them special..."
            value={formData.description}
            onChange={(e) => updateField("description", e.target.value)}
            rows={4}
          />
        </CardContent>
      </Card>

      {/* Photos */}
      <Card>
        <CardHeader>
          <CardTitle>Photos</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="font-body text-sm text-gray-500 mb-4">
            Upload up to 6 photos. The first photo will be the main image.
          </p>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-4">
            {photoPreviewUrls.map((url, index) => (
              <div key={index} className="relative aspect-square">
                <img
                  src={url}
                  alt={`Photo ${index + 1}`}
                  className="w-full h-full object-cover border-4 border-gray-600"
                />
                <button
                  type="button"
                  onClick={() => removePhoto(index)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-error text-white border-2 border-gray-600 flex items-center justify-center font-pixel text-xs"
                >
                  ✕
                </button>
                {index === 0 && (
                  <span className="absolute bottom-0 left-0 right-0 bg-pink-300 text-center font-pixel text-xs py-1 border-t-2 border-gray-600">
                    Main
                  </span>
                )}
              </div>
            ))}

            {photoPreviewUrls.length < 6 && (
              <label className="aspect-square border-4 border-dashed border-gray-400 flex flex-col items-center justify-center cursor-pointer hover:border-gray-600 hover:bg-cream-200 transition-colors">
                <span className="text-2xl mb-1">+</span>
                <span className="font-pixel text-xs text-gray-500">Add</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Special Requirements */}
      <Card>
        <CardHeader>
          <CardTitle>Special Requirements</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="font-body text-sm text-gray-500 mb-4">
            Select any special requirements for this pet. These will be used as hard filters when matching with adopters.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Checkbox
              label="Needs a yard or outdoor space"
              checked={formData.specialRequirements.needsYard}
              onChange={(e) => updateRequirement("needsYard", e.target.checked)}
            />
            <Checkbox
              label="Needs a quiet environment"
              checked={formData.specialRequirements.needsQuietEnvironment}
              onChange={(e) => updateRequirement("needsQuietEnvironment", e.target.checked)}
            />
            <Checkbox
              label="No young children (under 10)"
              checked={formData.specialRequirements.noYoungChildren}
              onChange={(e) => updateRequirement("noYoungChildren", e.target.checked)}
            />
            <Checkbox
              label="Must be only pet"
              checked={formData.specialRequirements.noOtherPets}
              onChange={(e) => updateRequirement("noOtherPets", e.target.checked)}
            />
            <Checkbox
              label="Needs other pets for company"
              checked={formData.specialRequirements.needsOtherPets}
              onChange={(e) => updateRequirement("needsOtherPets", e.target.checked)}
            />
            <Checkbox
              label="Needs experienced owner"
              checked={formData.specialRequirements.needsExperiencedOwner}
              onChange={(e) => updateRequirement("needsExperiencedOwner", e.target.checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Submit */}
      <div className="flex justify-end gap-4">
        <Button type="button" variant="ghost">
          Cancel
        </Button>
        <Button type="submit">
          Publish Pet
        </Button>
      </div>
    </form>
  );
}
