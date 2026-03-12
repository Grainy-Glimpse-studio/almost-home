"use client";

import { Card, CardContent, CardHeader, CardTitle, Badge, Progress, Button } from "@/components/ui";

export interface CategoryScoreData {
  category: string;
  label: string;
  icon: string;
  score: number;
  maxScore: number;
}

export interface TextAnswer {
  question: string;
  answer: string;
}

export interface ReportCardData {
  applicantName: string;
  contactType: "email" | "phone" | "wechat";
  contactValue: string;
  submittedAt: string;
  totalScore: number;
  maxScore: number;
  hardRequirementsMet: boolean;
  hardFailReasons: string[];
  categoryScores: CategoryScoreData[];
  textAnswers: TextAnswer[];
}

interface ReportCardProps {
  data: ReportCardData;
  onMatch?: () => void;
  onReject?: () => void;
}

export function ReportCard({ data, onMatch, onReject }: ReportCardProps) {
  const percentage = Math.round((data.totalScore / data.maxScore) * 100);

  const getScoreColor = (pct: number) => {
    if (pct >= 80) return "success";
    if (pct >= 60) return "warning";
    return "error";
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>{data.applicantName}</CardTitle>
            <p className="font-body text-sm text-gray-500 mt-1">
              {data.contactType}: {data.contactValue}
            </p>
            <p className="font-body text-xs text-gray-400">
              Applied {data.submittedAt}
            </p>
          </div>

          {/* Overall Score */}
          <div className="text-center">
            <div
              className={`
                w-20 h-20 border-4 border-gray-600 flex items-center justify-center
                ${data.hardRequirementsMet
                  ? percentage >= 80
                    ? "bg-mint-200"
                    : percentage >= 60
                    ? "bg-warning"
                    : "bg-pink-200"
                  : "bg-error"
                }
              `}
            >
              {data.hardRequirementsMet ? (
                <span className="font-pixel text-2xl text-gray-600">{percentage}%</span>
              ) : (
                <span className="font-pixel text-lg text-white">NO MATCH</span>
              )}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Hard Requirement Failures */}
        {!data.hardRequirementsMet && (
          <div className="p-4 bg-error/20 border-2 border-error">
            <h4 className="font-pixel text-sm text-error mb-2">Hard Requirements Not Met</h4>
            <ul className="space-y-1">
              {data.hardFailReasons.map((reason, idx) => (
                <li key={idx} className="font-body text-sm text-gray-600">
                  • {reason}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Category Scores */}
        <div>
          <h4 className="font-pixel text-sm text-gray-600 mb-3">Score Breakdown</h4>
          <div className="space-y-3">
            {data.categoryScores.map((cat) => {
              const catPct = Math.round((cat.score / cat.maxScore) * 100) || 0;
              return (
                <div key={cat.category}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-body text-sm text-gray-600">
                      {cat.icon} {cat.label}
                    </span>
                    <span className="font-pixel text-xs text-gray-500">
                      {cat.score}/{cat.maxScore} ({catPct}%)
                    </span>
                  </div>
                  <Progress
                    value={cat.score}
                    max={cat.maxScore}
                    variant={getScoreColor(catPct) as "success" | "warning" | "error"}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Text Answers */}
        {data.textAnswers.length > 0 && (
          <div>
            <h4 className="font-pixel text-sm text-gray-600 mb-3">Written Responses</h4>
            <div className="space-y-4">
              {data.textAnswers.map((ta, idx) => (
                <div key={idx} className="p-3 bg-cream-200 border-2 border-gray-400">
                  <p className="font-body text-sm text-gray-500 mb-1">{ta.question}</p>
                  <p className="font-body text-gray-600">{ta.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-4 pt-4 border-t-2 border-gray-300">
          <Button variant="ghost" onClick={onReject} className="flex-1">
            Reject
          </Button>
          <Button
            variant="success"
            onClick={onMatch}
            className="flex-1"
            disabled={!data.hardRequirementsMet}
          >
            Match
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Multiple reports list
interface ReportListProps {
  reports: ReportCardData[];
  onMatch?: (index: number) => void;
  onReject?: (index: number) => void;
}

export function ReportList({ reports, onMatch, onReject }: ReportListProps) {
  const sortedReports = [...reports].sort((a, b) => {
    // Sort by: hard requirements met first, then by score
    if (a.hardRequirementsMet !== b.hardRequirementsMet) {
      return a.hardRequirementsMet ? -1 : 1;
    }
    const aPercent = a.totalScore / a.maxScore;
    const bPercent = b.totalScore / b.maxScore;
    return bPercent - aPercent;
  });

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="flex gap-4 flex-wrap">
        <Badge>Total: {reports.length}</Badge>
        <Badge variant="success">
          Qualified: {reports.filter((r) => r.hardRequirementsMet).length}
        </Badge>
        <Badge variant="error">
          Not Qualified: {reports.filter((r) => !r.hardRequirementsMet).length}
        </Badge>
      </div>

      {/* Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sortedReports.map((report, idx) => (
          <ReportCard
            key={idx}
            data={report}
            onMatch={() => onMatch?.(idx)}
            onReject={() => onReject?.(idx)}
          />
        ))}
      </div>
    </div>
  );
}
