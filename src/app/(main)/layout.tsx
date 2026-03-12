import Link from "next/link";
import { Button } from "@/components/ui";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-cream-100 flex flex-col">
      {/* Header */}
      <header className="p-4 border-b-4 border-gray-600 bg-cream-100 flex justify-between items-center">
        <Link href="/" className="font-pixel text-xl text-gray-600 hover:text-pink-400 transition-colors">
          Almost Home
        </Link>

        <nav className="flex items-center gap-4">
          <Link href="/browse">
            <Button variant="ghost" size="sm">Browse</Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="ghost" size="sm">Dashboard</Button>
          </Link>
          {/* TODO: Show user avatar or login button based on auth state */}
          <Link href="/login">
            <Button size="sm">Login</Button>
          </Link>
        </nav>
      </header>

      {/* Content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
