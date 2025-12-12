import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  title: string;
  description: string;
  details: string[];
  icon: LucideIcon;
}

export interface ProductCategory {
  title: string;
  content: string;
}

export interface StatItem {
  label: string;
  value: string;
}