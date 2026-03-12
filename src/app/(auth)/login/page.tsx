"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Input, Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // TODO: Implement Supabase auth
    console.log("Login attempt:", { email, password });

    // Simulated delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    setError("Supabase auth not configured yet. Please set up your Supabase project.");
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Welcome Back</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            type="email"
            label="Email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            type="password"
            label="Password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="text-sm text-error font-body">{error}</p>
          )}

          <Button type="submit" disabled={isLoading} className="mt-2">
            {isLoading ? "Logging in..." : "Login"}
          </Button>
        </form>
      </CardContent>

      <CardFooter className="flex-col gap-2">
        <p className="font-body text-sm text-gray-500">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-pink-400 hover:underline">
            Register
          </Link>
        </p>
        <Link href="/forgot-password" className="font-body text-sm text-gray-400 hover:text-gray-600">
          Forgot your password?
        </Link>
      </CardFooter>
    </Card>
  );
}
