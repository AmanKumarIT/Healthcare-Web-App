import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Patient Dashboard - HealthCare Support',
  description:
    'View and manage patient symptom submissions. Monitor urgency levels, search records, and track AI-generated health assessments in real time.',
  openGraph: {
    title: 'Patient Dashboard - HealthCare Support',
    description:
      'View and manage patient symptom submissions with urgency filters and AI-generated assessments.',
  },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
