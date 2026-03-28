"use client";

import { useState } from "react";

import AIResponseCard from "@/components/AIResponseCard";


type FormData = {
  name: string;
  age: string;
  contact: string;
  symptoms: string;
  urgency: string;
};

type FormErrors = Partial<FormData>;

type AIResponse = {
  summary?: string;
  urgency_suggestion?: string;
  advice?: string[];
  disclaimer?: string;
};

const urgencyOptions = [
  { value: "", label: "Select urgency level..." },
  { value: "low", label: "🟢 Low — Minor discomfort, not urgent" },
  { value: "medium", label: "🟡 Medium — Concerning symptoms, needs attention" },
  { value: "high", label: "🟠 High — Serious symptoms, seek care today" },
  { value: "emergency", label: "🔴 Emergency — Life-threatening, call 911 now" },
];

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Full name is required";
  if (!data.age || isNaN(Number(data.age)) || Number(data.age) < 1 || Number(data.age) > 120)
    errors.age = "Please enter a valid age (1–120)";
  if (!data.contact.trim()) errors.contact = "Contact information is required";
  if (!data.symptoms.trim() || data.symptoms.trim().length < 10)
    errors.symptoms = "Please describe your symptoms (at least 10 characters)";
  if (!data.urgency) errors.urgency = "Please select an urgency level";
  return errors;
}

export default function FormPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    age: "",
    contact: "",
    symptoms: "",
    urgency: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<AIResponse | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          age: Number(formData.age),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Submission failed. Please try again.");
      }

      setAiResponse(data.ai_response);
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "An unexpected error occurred."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({ name: "", age: "", contact: "", symptoms: "", urgency: "" });
    setErrors({});
    setAiResponse(null);
    setSubmitError(null);
    setSubmitted(false);
  };

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-xl border text-gray-800 text-sm transition-all duration-200 outline-none focus:ring-2 ${
      errors[field]
        ? "border-red-300 bg-red-50 focus:ring-red-200 focus:border-red-400"
        : "border-gray-200 bg-white focus:ring-blue-200 focus:border-blue-400 hover:border-gray-300"
    }`;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-blue-600 text-sm font-medium mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Health Assessment Form
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
          Describe Your Symptoms
        </h1>
        <p className="text-gray-500 text-base max-w-md mx-auto">
          Fill in the form below and our AI will analyze your symptoms and provide guidance.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-lg p-8">
        {!submitted ? (
          <form onSubmit={handleSubmit} noValidate className="space-y-6" id="health-form">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name <span className="text-red-400">*</span>
              </label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={inputClass("name")}
                disabled={isLoading}
                autoComplete="name"
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {errors.name}
                </p>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="age" className="block text-sm font-semibold text-gray-700 mb-2">
                  Age <span className="text-red-400">*</span>
                </label>
                <input
                  id="age"
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Your age"
                  min={1}
                  max={120}
                  className={inputClass("age")}
                  disabled={isLoading}
                />
                {errors.age && (
                  <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.age}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="contact" className="block text-sm font-semibold text-gray-700 mb-2">
                  Contact <span className="text-red-400">*</span>
                </label>
                <input
                  id="contact"
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="Phone or email"
                  className={inputClass("contact")}
                  disabled={isLoading}
                  autoComplete="tel"
                />
                {errors.contact && (
                  <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.contact}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="symptoms" className="block text-sm font-semibold text-gray-700 mb-2">
                Symptoms <span className="text-red-400">*</span>
              </label>
              <textarea
                id="symptoms"
                name="symptoms"
                value={formData.symptoms}
                onChange={handleChange}
                placeholder="Describe your symptoms in detail. Include duration, severity, and any related factors (e.g., fever for 3 days, severe headache, difficulty breathing...)"
                rows={5}
                className={`${inputClass("symptoms")} resize-none leading-relaxed`}
                disabled={isLoading}
                maxLength={2000}
              />
              <div className="flex justify-between items-center mt-1">
                {errors.symptoms ? (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.symptoms}
                  </p>
                ) : (
                  <span />
                )}
                <span className="text-xs text-gray-400">{formData.symptoms.length}/2000</span>
              </div>
            </div>

            <div>
              <label htmlFor="urgency" className="block text-sm font-semibold text-gray-700 mb-2">
                Urgency Level <span className="text-red-400">*</span>
              </label>
              <select
                id="urgency"
                name="urgency"
                value={formData.urgency}
                onChange={handleChange}
                className={`${inputClass("urgency")} cursor-pointer appearance-none bg-no-repeat`}
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`, backgroundPosition: "right 12px center", backgroundSize: "20px", paddingRight: "40px" }}
                disabled={isLoading}
              >
                {urgencyOptions.map((opt) => (
                  <option key={opt.value} value={opt.value} disabled={opt.value === ""}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.urgency && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {errors.urgency}
                </p>
              )}
            </div>

            {submitError && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700 flex items-start gap-2">
                <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {submitError}
              </div>
            )}

            <button
              type="submit"
              id="submit-btn"
              disabled={isLoading}
              className="w-full py-4 px-6 bg-gradient-to-r from-blue-500 to-teal-400 hover:from-blue-600 hover:to-teal-500 disabled:from-gray-300 disabled:to-gray-300 text-white font-bold rounded-xl shadow-md hover:shadow-lg disabled:shadow-none transition-all duration-300 flex items-center justify-center gap-3 text-base"
            >
              {isLoading ? (
                <>
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Analyzing your symptoms...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Submit for AI Analysis
                </>
              )}
            </button>

            <p className="text-center text-xs text-gray-400">
              Your data is encrypted and securely stored. This tool does not replace professional medical advice.
            </p>
          </form>
        ) : (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">Analysis Complete!</h2>
            <p className="text-gray-500 text-sm mb-6">Your submission has been saved to our database.</p>
            {aiResponse && (
              <AIResponseCard response={aiResponse} patientName={formData.name} />
            )}
            <button
              id="new-submission-btn"
              onClick={handleReset}
              className="mt-8 px-8 py-3 bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold rounded-xl border border-blue-200 transition-colors text-sm"
            >
              Submit Another Inquiry
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
