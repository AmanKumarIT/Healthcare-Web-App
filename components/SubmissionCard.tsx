interface SubmissionCardProps {
  submission: {
    _id: string;
    name: string;
    age: number;
    urgency: string;
    symptoms: string;
    created_at: string;
    ai_response?: {
      summary?: string;
      urgency_suggestion?: string;
    };
  };
}

const urgencyColors: Record<string, string> = {
  low: "bg-emerald-100 text-emerald-700 border-emerald-200",
  medium: "bg-amber-100 text-amber-700 border-amber-200",
  high: "bg-orange-100 text-orange-700 border-orange-200",
  emergency: "bg-red-100 text-red-700 border-red-200",
};

export default function SubmissionCard({ submission }: SubmissionCardProps) {
  const urgency = submission.urgency || "medium";
  const urgencyClass =
    urgencyColors[urgency] || urgencyColors["medium"];
  const date = new Date(submission.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-5 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
            <span className="text-blue-600 font-bold text-sm">
              {submission.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <p className="font-semibold text-gray-800">{submission.name}</p>
            <p className="text-xs text-gray-500">Age: {submission.age}</p>
          </div>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold border capitalize ${urgencyClass}`}
        >
          {urgency}
        </span>
      </div>

      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
          Symptoms
        </p>
        <p className="text-sm text-gray-600 line-clamp-2">{submission.symptoms}</p>
      </div>

      {submission.ai_response?.summary && (
        <div className="bg-blue-50 rounded-xl p-3 border border-blue-100">
          <p className="text-xs font-semibold text-blue-500 uppercase tracking-wide mb-1">
            AI Summary
          </p>
          <p className="text-xs text-gray-600 line-clamp-3">
            {submission.ai_response.summary}
          </p>
        </div>
      )}

      <p className="text-xs text-gray-400 pt-1 border-t border-gray-50">
        Submitted: {date}
      </p>
    </div>
  );
}
