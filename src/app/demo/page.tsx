import Link from "next/link";
import { Card, CardContent, Button } from "@/components/ui";

const demos = [
  {
    title: "Questionnaire Builder",
    description: "Create and customize questionnaires with drag & drop",
    href: "/demo/questionnaire",
    icon: "📋",
    status: "ready",
  },
  {
    title: "Pet Form",
    description: "Publish a new pet with photos and requirements",
    href: "/demo/pet-form",
    icon: "🐾",
    status: "ready",
  },
  {
    title: "Report Card",
    description: "View application scores and answers",
    href: "/demo/report",
    icon: "📊",
    status: "ready",
  },
  {
    title: "Poster Generator",
    description: "Generate shareable posters with QR codes",
    href: "/demo/poster",
    icon: "🖼️",
    status: "ready",
  },
];

export default function DemoIndexPage() {
  return (
    <div className="min-h-screen bg-cream-100">
      {/* Header */}
      <header className="p-4 border-b-4 border-gray-600 flex justify-between items-center">
        <Link href="/" className="font-pixel text-xl text-gray-600 hover:text-pink-400">
          Almost Home
        </Link>
        <span className="font-body text-sm text-gray-500">Component Demos</span>
      </header>

      {/* Content */}
      <main className="p-6 max-w-4xl mx-auto">
        <h1 className="font-pixel text-2xl text-gray-600 mb-2">
          UI Component Demos
        </h1>
        <p className="font-body text-gray-500 mb-8">
          Preview and test individual components before backend integration.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {demos.map((demo) => (
            <Card key={demo.href}>
              <CardContent>
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{demo.icon}</div>
                  <div className="flex-1">
                    <h2 className="font-pixel text-sm text-gray-600 mb-1">
                      {demo.title}
                    </h2>
                    <p className="font-body text-sm text-gray-500 mb-3">
                      {demo.description}
                    </p>
                    {demo.status === "ready" ? (
                      <Link href={demo.href}>
                        <Button size="sm">View Demo</Button>
                      </Link>
                    ) : (
                      <Button size="sm" disabled>
                        Coming Soon
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
