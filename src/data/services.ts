export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  features: string[];
  color: string;
}

export const services: Service[] = [
  {
    id: 1,
    title: 'Architectural & Engineering Design',
    description: 'Comprehensive building design services integrating Ethiopian heritage with modern innovation and sustainability.',
    icon: 'Building2',
    features: [
      'Architectural Design',
      'Structural Engineering',
      'Electrical & Mechanical Systems',
      'Sanitary & Plumbing Systems',
    ],
    color: '#1E3A8A',
  },
  {
    id: 2,
    title: 'Urban & Environmental Services',
    description: 'Strategic urban planning and environmental solutions that balance development with ecological responsibility.',
    icon: 'Map',
    features: [
      'Urban & Regional Master Plans',
      'Environmental Impact Assessment',
      'Landscape Architecture & Design',
      'Topographic Surveys',
    ],
    color: '#1E3A8A',
  },
  {
    id: 3,
    title: 'Infrastructure & Civil Engineering',
    description: 'Robust civil infrastructure solutions connecting communities and powering economic progress.',
    icon: 'Construction',
    features: [
      'Road & Highway Design',
      'Bridge & Transportation Structures',
      'Irrigation & Water Resources',
      'Infrastructure Master Planning',
    ],
    color: '#1E3A8A',
  },
  {
    id: 4,
    title: 'Terminal Design',
    description: 'Innovative airport and bus terminal designs that blend cultural storytelling with cutting-edge functionality.',
    icon: 'Plane',
    features: [
      'Airport Terminal Design',
      'Bus Terminal Design',
      'Transportation Hub Planning',
      'Facility Management Design',
    ],
    color: '#1E3A8A',
  },
  {
    id: 5,
    title: 'Construction Supervision & PM',
    description: 'End-to-end project management ensuring quality, compliance, and timely delivery on every project.',
    icon: 'ClipboardCheck',
    features: [
      'Contract Administration',
      'Quality Control & Assurance',
      'Site Supervision',
      'Project Scheduling & Monitoring',
    ],
    color: '#1E3A8A',
  },
  {
    id: 6,
    title: 'Feasibility Study & EIA',
    description: 'Rigorous feasibility analysis and environmental impact assessments to guide strategic project decisions.',
    icon: 'BarChart3',
    features: [
      'Feasibility Studies',
      'Strategic Planning & Site Analysis',
      'Concept Development & Cost Estimates',
      'Environmental Policy Drafting',
    ],
    color: '#1E3A8A',
  },
];
