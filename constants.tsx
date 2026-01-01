
import { Service, PortfolioItem, Testimonial, TeamMember } from './types';

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Wedding Stories',
    description: 'Capturing the raw emotion and delicate details of your special day with a cinematic touch.',
    image: 'https://picsum.photos/seed/wedding1/800/1000'
  },
  {
    id: 's2',
    title: 'Portrait Artistry',
    description: 'Character-driven portraits that reveal the true essence of the individual through light and shadow.',
    image: 'https://picsum.photos/seed/portrait1/800/1000'
  },
  {
    id: 's3',
    title: 'Commercial Visuals',
    description: 'Elevating brands through high-end imagery and storytelling that resonates with your audience.',
    image: 'https://picsum.photos/seed/comm1/800/1000'
  },
  {
    id: 's4',
    title: 'Cinematic Film',
    description: 'Moving stories told through a lens of emotion, sound, and visual perfection.',
    image: 'https://picsum.photos/seed/film1/800/1000'
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  { id: 'p1', title: 'The Golden Hour Couple', category: 'Wedding', image: 'https://picsum.photos/seed/w1/600/800', aspect: 'portrait' },
  { id: 'p2', title: 'Urban Elegance', category: 'Commercial', image: 'https://picsum.photos/seed/c1/800/600', aspect: 'landscape' },
  { id: 'p3', title: 'Soulful Eyes', category: 'Portrait', image: 'https://picsum.photos/seed/pt1/600/600', aspect: 'square' },
  { id: 'p4', title: 'The Grand Entrance', category: 'Wedding', image: 'https://picsum.photos/seed/w2/800/600', aspect: 'landscape' },
  { id: 'p5', title: 'Product Perfection', category: 'Commercial', image: 'https://picsum.photos/seed/c2/600/800', aspect: 'portrait' },
  { id: 'p6', title: 'Midnight Whispers', category: 'Cinematic', image: 'https://picsum.photos/seed/ci1/600/600', aspect: 'square' },
  { id: 'p7', title: 'Mountain Vows', category: 'Wedding', image: 'https://picsum.photos/seed/w3/600/900', aspect: 'portrait' },
  { id: 'p8', title: 'Fashion Forward', category: 'Commercial', image: 'https://picsum.photos/seed/c3/800/500', aspect: 'landscape' },
  { id: 'p9', title: 'Inner Calm', category: 'Portrait', image: 'https://picsum.photos/seed/pt2/600/800', aspect: 'portrait' }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Eleanor Vance',
    role: 'Bride',
    content: 'The team at Lumina didn\'t just take photos; they captured the very soul of our wedding. Every time we look at the album, we relive the emotions all over again.',
    image: 'https://picsum.photos/seed/face1/100/100',
    rating: 5
  },
  {
    id: 't2',
    name: 'Julian Thorne',
    role: 'Creative Director',
    content: 'A truly professional experience. Their eye for detail and ability to work with complex lighting setups for our campaign was unparalleled.',
    image: 'https://picsum.photos/seed/face2/100/100',
    rating: 5
  },
  {
    id: 't3',
    name: 'Sophia Chen',
    role: 'Entrepreneur',
    content: 'I\'ve never felt more comfortable in front of a camera. They have a way of making you feel at ease while delivering world-class results.',
    image: 'https://picsum.photos/seed/face3/100/100',
    rating: 4
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 'tm1',
    name: 'Alexander Lumi',
    role: 'Founder & Lead Photographer',
    bio: 'With over 15 years in the industry, Alexander brings a refined editorial eye to every shoot.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'tm2',
    name: 'Seraphina Vale',
    role: 'Cinematographer',
    bio: 'Seraphina specializes in motion storytelling, capturing the rhythm of emotions through her lens.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'tm3',
    name: 'Marcus Thorne',
    role: 'Art Director',
    bio: 'Marcus ensures the visual narrative of every project is cohesive, elegant, and on-brand.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800'
  }
];
