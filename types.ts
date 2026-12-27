export interface Project {
  title: string;
  description: string;
  imageUrl: string;
  link?: string;
  tags: string[];
  imageFit?: 'cover' | 'contain';
  readMore?: string;
  date?: string;  // Start month, e.g. 'Nov 2024', hidden when empty
}

export interface Note {
  courseTitle: string;
  description: string;
  date: string;
  downloadUrl: string;
}