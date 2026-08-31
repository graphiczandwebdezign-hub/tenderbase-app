// ═══════════════════════════════════════════════════════
// TENDERBASE — MOCK NOTIFICATION DATA
// ═══════════════════════════════════════════════════════

import { NotificationItem } from '@/types';

export const mockNotifications: NotificationItem[] = [
  {
    id: 'n1',
    type: 'match',
    title: 'New opportunity matches your criteria',
    description: 'ICT Hardware & Support — 92% match',
    time: '8 minutes ago',
    read: false,
    tenderId: '1',
  },
  {
    id: 'n2',
    type: 'closing',
    title: 'Saved tender closing soon',
    description: 'Consulting Services for Financial Audit — 3 days left',
    time: '2 hours ago',
    read: false,
    tenderId: '5',
  },
  {
    id: 'n3',
    type: 'update',
    title: 'Tender document updated',
    description: 'Supply and Delivery of ICT Hardware — new document added',
    time: '5 hours ago',
    read: true,
    tenderId: '1',
  },
  {
    id: 'n4',
    type: 'match',
    title: '3 new opportunities match your criteria',
    description: 'Construction, ICT, and Engineering tenders added',
    time: 'Yesterday',
    read: true,
  },
  {
    id: 'n5',
    type: 'system',
    title: 'New tenders in Western Cape',
    description: '12 new tenders published in your region',
    time: 'Yesterday',
    read: true,
  },
  {
    id: 'n6',
    type: 'system',
    title: 'Welcome to TenderBase',
    description: 'Your personalized feed is ready to explore',
    time: '3 days ago',
    read: true,
  },
];
