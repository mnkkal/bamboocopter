import { Metadata } from 'next';
import { ContactPageView } from '@/components/ContactPageView';

export const metadata: Metadata = {
  title: 'Drone Lab Quote, FPV Course Enrollment & Defence Procurement',
  description:
    'Contact Bamboo Copter for turnkey drone lab setup cost & blueprints across India, Atal Tinkering Lab (ATL) kits, FPV & DGCA pilot course fees, and defence UAV procurement.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Bamboo Copter | Drone Lab Setup & FPV Training Enquiries',
    description:
      'Direct aerospace engineering procurement channel for schools, universities, NCC/defence units, and FPV trainees across India.',
    url: '/contact',
  },
};

export default function ContactPage() {
  return <ContactPageView />;
}