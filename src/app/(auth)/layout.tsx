import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-cream-100 flex flex-col">
      {/* Header */}
      <header className="p-4">
        <Link href="/" className="font-pixel text-xl text-gray-600 hover:text-pink-400 transition-colors">
          Almost Home
        </Link>
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="p-4 text-center">
        <p className="font-body text-sm text-gray-400">
          Made with 💖 for pets and their future families
        </p>
      </footer>
    </div>
  );
}
