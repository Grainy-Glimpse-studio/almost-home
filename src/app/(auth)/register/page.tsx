"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Input, Card, CardHeader, CardTitle, CardContent, CardFooter, RadioGroup } from "@/components/ui";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [userType, setUserType] = useState<string>("adopter");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setIsLoading(false);
      return;
    }

    // TODO: Implement Supabase auth
    console.log("Register attempt:", { email, password, displayName, userType });

    // Simulated delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    setError("Supabase auth not configured yet. Please set up your Supabase project.");
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Create Account</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            type="text"
            label="Display Name"
            placeholder="Your name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            required
          />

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

          <Input
            type="password"
            label="Confirm Password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <div className="flex flex-col gap-2">
            <span className="font-pixel text-sm text-gray-600 uppercase">
              I am a...
            </span>
            <RadioGroup
              name="userType"
              value={userType}
              onChange={setUserType}
              options={[
                { value: "adopter", label: "Looking to adopt a pet" },
                { value: "rescuer", label: "Pet rescuer / shelter" },
              ]}
            />
          </div>

          {error && (
            <p className="text-sm text-error font-body">{error}</p>
          )}

          <Button type="submit" disabled={isLoading} className="mt-2">
            {isLoading ? "Creating account..." : "Register"}
          </Button>
        </form>
      </CardContent>

      <CardFooter>
        <p className="font-body text-sm text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="text-pink-400 hover:underline">
            Login
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
