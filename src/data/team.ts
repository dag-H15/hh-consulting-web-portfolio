export interface TeamMember {
  id: number;
  name: string;
  role: string;
  department: string;
  image: string;
  bio: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Hailemichael Solomon',
    role: 'General Manager',
    department: 'Executive',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Visionary leader driving HH Consulting\'s mission of engineered excellence across Ethiopia and beyond.',
  },
  {
    id: 2,
    name: 'Feven Girma',
    role: 'Deputy General Manager',
    department: 'Executive',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Strategic operations leader ensuring quality delivery and client satisfaction across all projects.',
  },
  {
    id: 3,
    name: 'Yitbarek Tekle',
    role: 'HR Manager',
    department: 'Human Resources',
    image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Dedicated to building and nurturing a world-class team of architects and engineers.',
  },
  {
    id: 4,
    name: 'Dibora Mesfin',
    role: 'Bid Department Head',
    department: 'Business Development',
    image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Expert in procurement and bid management, securing landmark projects across the region.',
  },
  {
    id: 5,
    name: 'Hailegiorgis Solomon',
    role: 'IT Department Lead',
    department: 'Technology',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Technology innovator implementing digital solutions to streamline engineering workflows.',
  },
  {
    id: 6,
    name: 'Design Department',
    role: 'Senior Architects & Engineers',
    department: 'Design',
    image: 'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Our award-winning design team brings technical excellence and creative vision to every project.',
  },
];
