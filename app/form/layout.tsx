import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Submit Symptoms - HealthCare Support',
  description:
    'Describe your symptoms and receive AI-powered health guidance instantly. Our system analyzes your input and provides urgency suggestions and basic precautions.',
  openGraph: {
    title: 'Submit Symptoms - HealthCare Support',
    description:
      'Describe your symptoms and receive AI-powered health guidance instantly.',
  },
};

export default function FormLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
