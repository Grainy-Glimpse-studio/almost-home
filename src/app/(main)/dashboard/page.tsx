"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, Button, Badge, Progress } from "@/components/ui";

type TabType = "adopter" | "rescuer";

// Mock data
const mockLikedPets = [
  { id: "1", name: "Luna", species: "cat", status: "available" },
  { id: "2", name: "Max", species: "dog", status: "pending" },
];

const mockApplications = [
  { id: "1", petName: "Luna", status: "pending", score: 85, submittedAt: "2024-01-15" },
  { id: "2", petName: "Buddy", status: "matched", score: 92, submittedAt: "2024-01-10" },
];

const mockMyPets = [
  {
    id: "1",
    name: "Whiskers",
    species: "cat",
    status: "available",
    applicationsCount: 5,
  },
  {
    id: "2",
    name: "Bella",
    species: "dog",
    status: "pending",
    applicationsCount: 3,
  },
];

const mockReceivedApplications = [
  { id: "1", petName: "Whiskers", applicantName: "John D.", score: 92, status: "pending" },
  { id: "2", petName: "Whiskers", applicantName: "Sarah M.", score: 78, status: "pending" },
  { id: "3", petName: "Bella", applicantName: "Mike R.", score: 85, status: "pending" },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<TabType>("adopter");

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="font-pixel text-2xl text-gray-600 mb-8">Dashboard</h1>

      {/* Tab Switcher */}
      <div className="flex gap-2 mb-8">
        <Button
          variant={activeTab === "adopter" ? "primary" : "ghost"}
          onClick={() => setActiveTab("adopter")}
        >
          Adopter
        </Button>
        <Button
          variant={activeTab === "rescuer" ? "primary" : "ghost"}
          onClick={() => setActiveTab("rescuer")}
        >
          Rescuer
        </Button>
      </div>

      {/* Adopter View */}
      {activeTab === "adopter" && (
        <div className="space-y-8">
          {/* Liked Pets */}
          <section>
            <h2 className="font-pixel text-lg text-gray-600 mb-4">Liked Pets</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {mockLikedPets.map((pet) => (
                <Card key={pet.id}>
                  <CardContent className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-pink-100 border-2 border-gray-600 flex items-center justify-center text-3xl">
                      {pet.species === "dog" ? "🐕" : "🐈"}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-pixel text-sm text-gray-600">{pet.name}</h3>
                      <Badge variant={pet.status === "available" ? "success" : "warning"} className="mt-1">
                        {pet.status}
                      </Badge>
                    </div>
                    <Button size="sm">View</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* My Applications */}
          <section>
            <h2 className="font-pixel text-lg text-gray-600 mb-4">My Applications</h2>
            <div className="space-y-4">
              {mockApplications.map((app) => (
                <Card key={app.id}>
                  <CardContent className="flex items-center gap-4">
                    <div className="flex-1">
                      <h3 className="font-pixel text-sm text-gray-600">{app.petName}</h3>
                      <p className="font-body text-xs text-gray-400">
                        Applied {app.submittedAt}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="font-pixel text-lg text-gray-600">{app.score}%</p>
                      <Progress value={app.score} className="w-20" />
                    </div>
                    <Badge
                      variant={
                        app.status === "matched"
                          ? "success"
                          : app.status === "rejected"
                          ? "error"
                          : "warning"
                      }
                    >
                      {app.status}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Rescuer View */}
      {activeTab === "rescuer" && (
        <div className="space-y-8">
          {/* My Listed Pets */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-pixel text-lg text-gray-600">My Pets</h2>
              <Button size="sm">+ Add Pet</Button>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {mockMyPets.map((pet) => (
                <Card key={pet.id}>
                  <CardContent className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-pink-100 border-2 border-gray-600 flex items-center justify-center text-3xl">
                      {pet.species === "dog" ? "🐕" : "🐈"}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-pixel text-sm text-gray-600">{pet.name}</h3>
                      <p className="font-body text-xs text-gray-400">
                        {pet.applicationsCount} applications
                      </p>
                    </div>
                    <Badge variant={pet.status === "available" ? "success" : "warning"}>
                      {pet.status}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Received Applications */}
          <section>
            <h2 className="font-pixel text-lg text-gray-600 mb-4">Applications</h2>
            <div className="space-y-4">
              {mockReceivedApplications.map((app) => (
                <Card key={app.id}>
                  <CardContent className="flex items-center gap-4">
                    <div className="flex-1">
                      <h3 className="font-pixel text-sm text-gray-600">
                        {app.applicantName}
                      </h3>
                      <p className="font-body text-xs text-gray-400">
                        Applied for {app.petName}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="font-pixel text-lg text-gray-600">{app.score}%</p>
                      <Progress
                        value={app.score}
                        className="w-20"
                        variant={app.score >= 80 ? "success" : app.score >= 60 ? "warning" : "error"}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost">View</Button>
                      <Button size="sm" variant="success">Match</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
