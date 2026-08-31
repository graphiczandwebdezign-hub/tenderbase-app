// ═══════════════════════════════════════════════════════
// TENDERBASE — TYPE DEFINITIONS
// ═══════════════════════════════════════════════════════

export type Province =
  | 'Eastern Cape'
  | 'Free State'
  | 'Gauteng'
  | 'KwaZulu-Natal'
  | 'Limpopo'
  | 'Mpumalanga'
  | 'Northern Cape'
  | 'North West'
  | 'Western Cape';

export type TenderCategory =
  | 'Construction'
  | 'ICT & Technology'
  | 'Security'
  | 'Transport'
  | 'Cleaning'
  | 'Professional Services'
  | 'Engineering'
  | 'Supply & Delivery';

export type TenderStatus = 'Active' | 'Closing Soon' | 'Closed';

export type TenderType = 'Supply & Delivery' | 'Services' | 'Construction' | 'Consulting';

export type PipelineStage = 'Saved' | 'Reviewing' | 'Interested' | 'Bid' | 'Won' | 'Archived';

export interface TenderDocument {
  id: string;
  name: string;
  fileType: 'PDF' | 'DOCX' | 'XLSX';
  size: string;
  downloaded: boolean;
}

export interface Tender {
  id: string;
  category: TenderCategory;
  title: string;
  organisation: string;
  province: Province;
  status: TenderStatus;
  tenderType: TenderType;
  closingDate: string;
  daysLeft: number;
  reference: string;
  publishedDate: string;
  description: string;
  matchScore?: number;
  matchLabel?: string;
  matchReasons?: string[];
  saved: boolean;
  documents: TenderDocument[];
}

export type NotificationType = 'match' | 'closing' | 'update' | 'system';

export interface NotificationItem {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  time: string;
  read: boolean;
  tenderId?: string;
}

export type SortOption = 'relevant' | 'newest' | 'closing' | 'updated' | 'az';

export interface FilterState {
  categories: TenderCategory[];
  provinces: Province[];
  closingWindow: 'any' | '7' | '14' | '30' | 'custom';
  status: TenderStatus[];
  keywords: string[];
}

export interface UserProfile {
  name: string;
  initials: string;
  industry: string;
  categories: TenderCategory[];
  provinces: Province[];
  subscriptionTier: 'Free' | 'Pro' | 'Enterprise';
  memberSince: string;
}

export interface StatItem {
  label: string;
  value: number;
  icon: string;
  color: string;
  bgColor: string;
}
