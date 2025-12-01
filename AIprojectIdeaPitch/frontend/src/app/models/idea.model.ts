export interface Idea {
  id: number;
  title: string;
  description: string;
  category: string;
  createdDate: Date;
  updatedDate: Date;
  votes: number;
  author: string;
}

export interface CreateIdeaDto {
  title: string;
  description: string;
  category: string;
  author: string;
}

export interface UpdateIdeaDto {
  title?: string;
  description?: string;
  category?: string;
}