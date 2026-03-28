interface AIResponseCardProps {
  response: {
    summary?: string;
    urgency_suggestion?: string;
    advice?: string[];
    disclaimer?: string;
  };
  patientName?: string;
}

const urgencyConfig: Record<
  string,
  { label: string; color: string; bg: string; border: string; icon: string }
> = {
  low: {
    label: "Low Urgency",
    color: "text-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    icon: "✓",
  },
  medium: {
    label: "Medium Urgency",
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
    icon: "⚠",
  },
  high: {
    label: "High Urgency",
    color: "text-orange-700",
    bg: "bg-orange-50",
    border: "border-orange-300",
    icon: "!",
  },
  emergency: {
    label: "EMERGENCY",
    color: "text-red-700",
    bg: "bg-red-50",
    border: "border-red-300",
    icon: "🚨",
  },
};

export default function AIResponseCard({
  response,
  patientName,
}: AIResponseCardProps) {
  const urgency = response.urgency_suggestion?.toLowerCase() || "medium";
  const config = urgencyConfig[urgency] || urgencyConfig["medium"];

  return (
    <div className="mt-8 rounded-2xl border border-blue-100 bg-white shadow-lg overflow-hidden animate-fadeIn">
      <div className="bg-gradient-to-r from-blue-500 to-teal-400 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg leading-tight">
              AI Health Analysis
            </h3>
            {patientName && (
              <p className="text-blue-100 text-sm">
                For: {patientName}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 space-y-5">
        <div className="flex items-center gap-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
          <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
            <svg
              className="w-4 h-4 text-emerald-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <p className="text-emerald-800 text-sm font-medium">
            Submission saved successfully. Your case has been recorded.
          </p>
        </div>

        <div
          className={`flex items-center gap-3 p-4 rounded-xl border ${config.bg} ${config.border}`}
        >
          <span
            className={`text-2xl font-bold ${config.color} w-8 text-center`}
          >
            {config.icon}
          </span>
          <div>
            <p className={`font-bold text-sm uppercase tracking-wide ${config.color}`}>
              Urgency Assessment
            </p>
            <p className={`text-xl font-extrabold ${config.color}`}>
              {config.label}
            </p>
          </div>
        </div>

        {response.summary && (
          <div>
            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Symptom Summary
            </h4>
            <p className="text-gray-700 text-sm leading-relaxed bg-gray-50 rounded-xl p-4 border border-gray-100">
              {response.summary}
            </p>
          </div>
        )}

        {response.advice && response.advice.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Basic Precautions
            </h4>
            <ul className="space-y-2">
              {response.advice.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100"
                >
                  <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                    {index + 1}
                  </span>
                  <span className="text-gray-700 text-sm leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {response.disclaimer && (
          <div className="flex items-start gap-2 p-3 bg-gray-50 rounded-xl border border-gray-200">
            <svg
              className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-xs text-gray-500 italic">{response.disclaimer}</p>
          </div>
        )}
      </div>
    </div>
  );
}
