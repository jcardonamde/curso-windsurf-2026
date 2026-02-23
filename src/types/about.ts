export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
}

export interface Talk {
  id: string;
  title: string;
  summary: string;
  thumbnail: string;
  duration: string;
}
