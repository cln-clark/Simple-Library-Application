import axios from "axios";
import { Book } from "../models/book";

const API_URL = "http://localhost:3000/books"; // your Express backend

export const getBooks = async (): Promise<Book[]> => {
  const res = await axios.get(API_URL);
  return res.data.data;
};

export const getBookById = async (id: string): Promise<Book> => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

export const createBook = async (book: Book): Promise<Book> => {
  const res = await axios.post(API_URL, book);
  return res.data.data;
};

export const updateBook = async (book: Book): Promise<void> => {
  await axios.put(`${API_URL}/${book.id}`, book);
};

export const deleteBook = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};
