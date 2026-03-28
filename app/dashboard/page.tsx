"use client";

import { useEffect, useState } from "react";
import SubmissionCard from "@/components/SubmissionCard";

type Submission = {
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

type Stats = {
  total: number;
  byUrgency: Record<string, number>;
};

function computeStats(submissions: Submission[]): Stats {
  const byUrgency: Record<string, number> = {
    low: 0,
    medium: 0,
    high: 0,
    emergency: 0,
  };
  submissions.forEach((s) => {
    if (byUrgency[s.urgency] !== undefined) {
      byUrgency[s.urgency]++;
    }
  });
  return { total: submissions.length, byUrgency };
}

const urgencyStatConfig = [
  { key: "emergency", label: "Emergency", color: "text-red-600", bg: "bg-red-50", border: "border-red-200" },
  { key: "high", label: "High", color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-200" },
  { key: "medium", label: "Medium", color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200" },
  { key: "low", label: "Low", color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200" },
];

export default function DashboardPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterUrgency, setFilterUrgency] = useState<string>("all");
  const [searchName, setSearchName] = useState("");

  const fetchSubmissions = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/submissions");
      if (!res.ok) throw new Error("Failed to load submissions");
      const data = await res.json();
      setSubmissions(data.submissions || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const stats = computeStats(submissions);

  const filtered = submissions.filter((s) => {
    const matchesUrgency = filterUrgency === "all" || s.urgency === filterUrgency;
    const matchesSearch = s.name.toLowerCase().includes(searchName.toLowerCase());
    return matchesUrgency && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 border border-indigo-200 rounded-full text-indigo-600 text-sm font-medium mb-3">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            Admin Dashboard
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900">Patient Submissions</h1>
          <p className="text-gray-500 text-sm mt-1">Showing last 50 submissions from the database</p>
        </div>
        <button
          id="refresh-btn"
          onClick={fetchSubmissions}
          className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-medium rounded-xl text-sm transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Refresh
        </button>
      </div>

      {!isLoading && !error && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-8">
          <div className="sm:col-span-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 text-center">
            <p className="text-3xl font-extrabold text-gray-900">{stats.total}</p>
            <p className="text-xs text-gray-500 mt-1 font-medium">Total Cases</p>
          </div>
          {urgencyStatConfig.map((cfg) => (
            <div
              key={cfg.key}
              className={`bg-white rounded-2xl border shadow-sm p-5 text-center ${cfg.border}`}
            >
              <p className={`text-3xl font-extrabold ${cfg.color}`}>
                {stats.byUrgency[cfg.key] || 0}
              </p>
              <p className="text-xs text-gray-500 mt-1 font-medium">{cfg.label}</p>
            </div>
          ))}
        </div>
      )}

      {!isLoading && !error && submissions.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            id="search-input"
            type="text"
            placeholder="Search by patient name..."
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 bg-white"
          />
          <select
            id="urgency-filter"
            value={filterUrgency}
            onChange={(e) => setFilterUrgency(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-200 bg-white"
          >
            <option value="all">All Urgency Levels</option>
            <option value="emergency">🔴 Emergency</option>
            <option value="high">🟠 High</option>
            <option value="medium">🟡 Medium</option>
            <option value="low">🟢 Low</option>
          </select>
        </div>
      )}

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <svg className="w-10 h-10 animate-spin text-blue-400" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <p className="text-gray-500">Loading submissions...</p>
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center">
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.07 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <div className="text-center">
            <p className="font-semibold text-gray-900 mb-1">Failed to load submissions</p>
            <p className="text-sm text-gray-500 mb-4">{error}</p>
            <p className="text-xs text-gray-400">Make sure MONGODB_URI is configured in .env.local</p>
          </div>
          <button
            onClick={fetchSubmissions}
            className="px-5 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-medium transition-colors"
          >
            Try Again
          </button>
        </div>
      ) : submissions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div className="text-center">
            <p className="font-semibold text-gray-700 mb-1">No submissions yet</p>
            <p className="text-sm text-gray-400">Submissions will appear here after patients fill out the form.</p>
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500">No submissions match your search or filter.</p>
          <button onClick={() => { setSearchName(""); setFilterUrgency("all"); }} className="mt-3 text-blue-500 text-sm underline">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((submission) => (
            <SubmissionCard key={submission._id} submission={submission} />
          ))}
        </div>
      )}
    </div>
  );
}
