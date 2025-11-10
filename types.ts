import { LucideIcon } from 'lucide-react';

declare global {
  interface Window {
    PDFLib: any;
    pdfjsLib: any;
    JSZip: any;
    pako: any;
    gapi: any;
    Dropbox: any;
    // FIX: Add `google` to the window interface for the Google Picker API.
    google: any;
  }
}

export interface Tool {
  name: string;
  description: string;
  path: string;
  icon: LucideIcon;
}
