export interface Book {
  _id?: string;
  title: string;
  author: string;
  isbn?: string;
  genre?: string;
  copies: number;
  status: string;
  createdAt?: string;
}
