// ═══════════════════════════════════════════════════════
// TENDERBASE — MOCK TENDER DATA
// ═══════════════════════════════════════════════════════

import { Tender } from '@/types';

export const mockTenders: Tender[] = [
  {
    id: '1',
    category: 'ICT & Technology',
    title: 'Supply and Delivery of ICT Hardware',
    organisation: 'City of Cape Town',
    province: 'Western Cape',
    status: 'Active',
    tenderType: 'Supply & Delivery',
    closingDate: '24 September 2026',
    daysLeft: 12,
    reference: 'CCT/ICT/2026/047',
    publishedDate: '12 August 2026',
    description:
      'The City of Cape Town invites bids for the supply and delivery of ICT hardware including desktop computers, laptops, servers, and networking equipment. The successful bidder must be able to deliver to all City facilities across the Western Cape region.\n\nBids will be evaluated based on functionality, price, and BBBEE status. Compulsory briefing session to be held on 5 September 2026.',
    matchScore: 92,
    matchLabel: 'Excellent Match',
    matchReasons: ['Category match', 'Location match', 'Keyword match', 'Business criteria match'],
    saved: false,
    documents: [
      { id: 'd1', name: 'Tender Document.pdf', fileType: 'PDF', size: '2.4 MB', downloaded: false },
      { id: 'd2', name: 'Bid Specification.pdf', fileType: 'PDF', size: '1.8 MB', downloaded: false },
      { id: 'd3', name: 'BBBEE Certificate.pdf', fileType: 'PDF', size: '0.5 MB', downloaded: true },
    ],
  },
  {
    id: '2',
    category: 'Construction',
    title: 'Construction of Municipal Office Building',
    organisation: 'Department of Public Works',
    province: 'Gauteng',
    status: 'Active',
    tenderType: 'Construction',
    closingDate: '10 October 2026',
    daysLeft: 28,
    reference: 'DPW/CON/2026/112',
    publishedDate: '8 August 2026',
    description:
      'The Department of Public Works invites construction companies to submit bids for the construction of a new municipal office building in Pretoria. The project includes structural work, finishing, and landscaping.',
    matchScore: 80,
    matchLabel: 'Good Match',
    matchReasons: ['Category match', 'Location match'],
    saved: true,
    documents: [
      { id: 'd4', name: 'Tender Document.pdf', fileType: 'PDF', size: '3.1 MB', downloaded: false },
    ],
  },
  {
    id: '3',
    category: 'Engineering',
    title: 'Engineering Services for Road Upgrade',
    organisation: 'South African National Roads Agency',
    province: 'KwaZulu-Natal',
    status: 'Active',
    tenderType: 'Services',
    closingDate: '28 October 2026',
    daysLeft: 45,
    reference: 'SANRAL/ENG/2026/089',
    publishedDate: '15 August 2026',
    description:
      'SANRAL invites engineering firms to provide professional engineering services for the upgrade of the N3 corridor between Durban and Pietermaritzburg.',
    matchScore: 70,
    matchLabel: 'Good Match',
    matchReasons: ['Category match'],
    saved: false,
    documents: [
      { id: 'd5', name: 'Tender Document.pdf', fileType: 'PDF', size: '2.0 MB', downloaded: false },
    ],
  },
  {
    id: '4',
    category: 'Cleaning',
    title: 'Cleaning and Sanitation Services',
    organisation: 'City of Tshwane',
    province: 'Gauteng',
    status: 'Active',
    tenderType: 'Services',
    closingDate: '1 October 2026',
    daysLeft: 18,
    reference: 'COT/CLE/2026/045',
    publishedDate: '20 August 2026',
    description:
      'The City of Tshwane invites bids for the provision of cleaning and sanitation services across municipal buildings and facilities.',
    matchScore: 64,
    matchLabel: 'Fair Match',
    matchReasons: ['Location match'],
    saved: false,
    documents: [],
  },
  {
    id: '5',
    category: 'Professional Services',
    title: 'Consulting Services for Financial Audit',
    organisation: 'National Treasury',
    province: 'Gauteng',
    status: 'Closing Soon',
    tenderType: 'Consulting',
    closingDate: '10 September 2026',
    daysLeft: 3,
    reference: 'NT/CON/2026/077',
    publishedDate: '5 August 2026',
    description:
      'National Treasury invites audit firms to provide consulting services for a comprehensive financial audit of provincial departments.',
    matchScore: 85,
    matchLabel: 'Good Match',
    matchReasons: ['Category match', 'Location match', 'Keyword match'],
    saved: true,
    documents: [
      { id: 'd6', name: 'Tender Document.pdf', fileType: 'PDF', size: '1.5 MB', downloaded: false },
    ],
  },
  {
    id: '6',
    category: 'Security',
    title: 'Provision of Security Guard Services',
    organisation: 'City of Johannesburg',
    province: 'Gauteng',
    status: 'Closing Soon',
    tenderType: 'Services',
    closingDate: '12 September 2026',
    daysLeft: 5,
    reference: 'COJ/SEC/2026/033',
    publishedDate: '18 August 2026',
    description:
      'The City of Johannesburg invites security companies to submit bids for the provision of security guard services at municipal facilities.',
    saved: false,
    documents: [],
  },
  {
    id: '7',
    category: 'ICT & Technology',
    title: 'Network Infrastructure Upgrade',
    organisation: 'Eskom Holdings',
    province: 'Mpumalanga',
    status: 'Active',
    tenderType: 'Supply & Delivery',
    closingDate: '15 October 2026',
    daysLeft: 42,
    reference: 'ESK/ICT/2026/056',
    publishedDate: '22 August 2026',
    description:
      'Eskom Holdings invites bids for the upgrade of network infrastructure across power stations in Mpumalanga.',
    saved: true,
    documents: [
      { id: 'd7', name: 'Tender Document.pdf', fileType: 'PDF', size: '2.8 MB', downloaded: false },
    ],
  },
];

export const getTenderById = (id: string): Tender | undefined =>
  mockTenders.find((t) => t.id === id);

export const savedTenders = () => mockTenders.filter((t) => t.saved);
export const closingSoonTenders = () =>
  mockTenders.filter((t) => t.daysLeft <= 7 && t.status !== 'Closed');
export const recommendedTenders = () =>
  [...mockTenders].sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0)).slice(0, 4);
