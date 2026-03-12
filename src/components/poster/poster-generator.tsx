"use client";

import { useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Button, Card, CardContent } from "@/components/ui";

export interface PosterData {
  petName: string;
  species: "dog" | "cat" | "other";
  breed: string;
  age: string;
  gender: string;
  location: string;
  description: string;
  photoUrl?: string;
  questionnaireUrl: string;
}

interface PosterGeneratorProps {
  data: PosterData;
}

export function PosterGenerator({ data }: PosterGeneratorProps) {
  const posterRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    if (!posterRef.current) return;

    setIsGenerating(true);

    try {
      // Dynamic import html2canvas
      const html2canvas = (await import("html2canvas")).default;

      const canvas = await html2canvas(posterRef.current, {
        scale: 2,
        backgroundColor: "#FFF8F0",
        logging: false,
      });

      // Download as PNG
      const link = document.createElement("a");
      link.download = `${data.petName.toLowerCase()}-adoption-poster.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (error) {
      console.error("Failed to generate poster:", error);
      alert("Failed to generate poster. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const speciesEmoji = data.species === "dog" ? "🐕" : data.species === "cat" ? "🐈" : "🐾";

  return (
    <div className="space-y-6">
      {/* Poster Preview */}
      <div className="flex justify-center">
        <div
          ref={posterRef}
          className="w-[400px] bg-cream-100 p-6 border-4 border-gray-600"
          style={{ fontFamily: "system-ui, sans-serif" }}
        >
          {/* Header */}
          <div className="text-center mb-4">
            <h1
              className="text-2xl font-bold text-gray-600 uppercase tracking-wider"
              style={{ fontFamily: "Silkscreen, monospace" }}
            >
              Adopt Me!
            </h1>
          </div>

          {/* Photo Area */}
          <div className="aspect-square bg-pink-100 border-4 border-gray-600 mb-4 flex items-center justify-center">
            {data.photoUrl ? (
              <img
                src={data.photoUrl}
                alt={data.petName}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-8xl">{speciesEmoji}</span>
            )}
          </div>

          {/* Pet Info */}
          <div className="text-center mb-4">
            <h2
              className="text-3xl font-bold text-gray-600 mb-2"
              style={{ fontFamily: "Silkscreen, monospace" }}
            >
              {data.petName}
            </h2>
            <p className="text-sm text-gray-500 mb-1">
              {data.breed} • {data.age} • {data.gender}
            </p>
            <p className="text-xs text-gray-400">
              📍 {data.location}
            </p>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 text-center mb-4 line-clamp-3">
            {data.description}
          </p>

          {/* Divider */}
          <div className="border-t-4 border-dashed border-gray-400 my-4" />

          {/* QR Code Section */}
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 bg-white p-2 border-2 border-gray-600">
              <QRCodeSVG
                value={data.questionnaireUrl}
                size={80}
                level="M"
              />
            </div>
            <div className="flex-1">
              <p
                className="text-sm font-bold text-gray-600 mb-1"
                style={{ fontFamily: "Silkscreen, monospace" }}
              >
                Want to adopt?
              </p>
              <p className="text-xs text-gray-500">
                Scan the QR code to fill out the adoption questionnaire
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-4 pt-4 border-t-2 border-gray-300 text-center">
            <p
              className="text-xs text-gray-400"
              style={{ fontFamily: "Silkscreen, monospace" }}
            >
              Almost Home
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-center gap-4">
        <Button onClick={handleDownload} disabled={isGenerating}>
          {isGenerating ? "Generating..." : "Download PNG"}
        </Button>
      </div>

      {/* Instructions */}
      <Card>
        <CardContent>
          <h3 className="font-pixel text-sm text-gray-600 mb-2">How to use</h3>
          <ol className="font-body text-sm text-gray-500 space-y-1 list-decimal list-inside">
            <li>Click &quot;Download PNG&quot; to save the poster</li>
            <li>Print or share on social media</li>
            <li>Potential adopters scan the QR code</li>
            <li>They fill out your questionnaire</li>
            <li>Review applications in your dashboard</li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
