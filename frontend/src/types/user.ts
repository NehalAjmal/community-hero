export interface Profile {
  id: string;
  username: string;
  full_name: string;
  city?: string;
  avatar_url?: string;
  points: number;
  reports_count: number;
  verifications_count: number;
}
