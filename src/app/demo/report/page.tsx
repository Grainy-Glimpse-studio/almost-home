"use client";

import Link from "next/link";
import { Button } from "@/components/ui";
import { ReportList, ReportCardData } from "@/components/report";

// Mock data for demo
const mockReports: ReportCardData[] = [
  {
    applicantName: "Sarah Johnson",
    contactType: "email",
    contactValue: "sarah.j@email.com",
    submittedAt: "2 hours ago",
    totalScore: 18,
    maxScore: 20,
    hardRequirementsMet: true,
    hardFailReasons: [],
    categoryScores: [
      { category: "housing", label: "Housing", icon: "🏠", score: 4, maxScore: 4 },
      { category: "family", label: "Family", icon: "👨‍👩‍👧", score: 3, maxScore: 4 },
      { category: "experience", label: "Experience", icon: "⭐", score: 4, maxScore: 4 },
      { category: "time", label: "Time", icon: "⏰", score: 3, maxScore: 4 },
      { category: "financial", label: "Financial", icon: "💰", score: 2, maxScore: 2 },
      { category: "commitment", label: "Commitment", icon: "💖", score: 2, maxScore: 2 },
    ],
    textAnswers: [
      {
        question: "Why do you want to adopt this pet?",
        answer: "I've always loved cats and have been looking for a companion for my home office. I work remotely and have plenty of time to spend with a furry friend.",
      },
      {
        question: "What happened to your previous pets?",
        answer: "My previous cat, Whiskers, passed away peacefully at age 18 last year. She was with me through college and beyond.",
      },
    ],
  },
  {
    applicantName: "Mike Chen",
    contactType: "phone",
    contactValue: "+1 555-0123",
    submittedAt: "5 hours ago",
    totalScore: 14,
    maxScore: 20,
    hardRequirementsMet: true,
    hardFailReasons: [],
    categoryScores: [
      { category: "housing", label: "Housing", icon: "🏠", score: 3, maxScore: 4 },
      { category: "family", label: "Family", icon: "👨‍👩‍👧", score: 2, maxScore: 4 },
      { category: "experience", label: "Experience", icon: "⭐", score: 2, maxScore: 4 },
      { category: "time", label: "Time", icon: "⏰", score: 3, maxScore: 4 },
      { category: "financial", label: "Financial", icon: "💰", score: 2, maxScore: 2 },
      { category: "commitment", label: "Commitment", icon: "💖", score: 2, maxScore: 2 },
    ],
    textAnswers: [
      {
        question: "Why do you want to adopt this pet?",
        answer: "My kids have been asking for a pet for years. We finally have a house with a backyard and I think we're ready.",
      },
    ],
  },
  {
    applicantName: "Emily Rodriguez",
    contactType: "wechat",
    contactValue: "emily_r_2024",
    submittedAt: "1 day ago",
    totalScore: 8,
    maxScore: 20,
    hardRequirementsMet: false,
    hardFailReasons: [
      "Landlord does not allow pets",
      "Family members have allergies",
    ],
    categoryScores: [
      { category: "housing", label: "Housing", icon: "🏠", score: 0, maxScore: 4 },
      { category: "family", label: "Family", icon: "👨‍👩‍👧", score: 1, maxScore: 4 },
      { category: "experience", label: "Experience", icon: "⭐", score: 3, maxScore: 4 },
      { category: "time", label: "Time", icon: "⏰", score: 2, maxScore: 4 },
      { category: "financial", label: "Financial", icon: "💰", score: 1, maxScore: 2 },
      { category: "commitment", label: "Commitment", icon: "💖", score: 1, maxScore: 2 },
    ],
    textAnswers: [
      {
        question: "Why do you want to adopt this pet?",
        answer: "Luna looks so cute! I've always wanted a cat.",
      },
    ],
  },
  {
    applicantName: "David Kim",
    contactType: "email",
    contactValue: "dkim@example.com",
    submittedAt: "2 days ago",
    totalScore: 16,
    maxScore: 20,
    hardRequirementsMet: true,
    hardFailReasons: [],
    categoryScores: [
      { category: "housing", label: "Housing", icon: "🏠", score: 4, maxScore: 4 },
      { category: "family", label: "Family", icon: "👨‍👩‍👧", score: 4, maxScore: 4 },
      { category: "experience", label: "Experience", icon: "⭐", score: 2, maxScore: 4 },
      { category: "time", label: "Time", icon: "⏰", score: 2, maxScore: 4 },
      { category: "financial", label: "Financial", icon: "💰", score: 2, maxScore: 2 },
      { category: "commitment", label: "Commitment", icon: "💖", score: 2, maxScore: 2 },
    ],
    textAnswers: [
      {
        question: "Why do you want to adopt this pet?",
        answer: "We recently moved to a bigger house and want to add a pet to our family. We have experience with dogs from growing up.",
      },
      {
        question: "Who will care for the pet when you're away?",
        answer: "My parents live nearby and love animals. They've already agreed to help out whenever we travel.",
      },
    ],
  },
];

export default function ReportDemoPage() {
  const handleMatch = (index: number) => {
    alert(`Matched with ${mockReports[index].applicantName}!`);
  };

  const handleReject = (index: number) => {
    alert(`Rejected ${mockReports[index].applicantName}`);
  };

  return (
    <div className="min-h-screen bg-cream-100">
      {/* Header */}
      <header className="p-4 border-b-4 border-gray-600 flex justify-between items-center">
        <Link href="/" className="font-pixel text-xl text-gray-600 hover:text-pink-400">
          Almost Home
        </Link>
        <div className="flex items-center gap-4">
          <span className="font-body text-sm text-gray-500">Demo: Report Cards</span>
          <Link href="/demo">
            <Button variant="ghost" size="sm">All Demos</Button>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="p-6 max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="font-pixel text-2xl text-gray-600 mb-2">
            Applications for Luna
          </h1>
          <p className="font-body text-gray-500">
            Review applicant scores and responses. Applications are sorted by qualification and score.
          </p>
        </div>

        <ReportList
          reports={mockReports}
          onMatch={handleMatch}
          onReject={handleReject}
        />
      </main>
    </div>
  );
}
