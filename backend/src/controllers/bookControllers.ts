// src/controllers/bookController.ts
import { Request, Response, NextFunction } from 'express';
import { getDb } from '../config';

export const createBook = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const db = getDb();
    const { title, author, year } = req.body;

    if (!title || !author || typeof year !== "number") {
      return res.status(400).json({ message: "Invalid input" });
    }

    const newBook = { title: title.trim(), author: author.trim(), year, createdAt: new Date().toISOString() };
    const docRef = await db.collection("Books").add(newBook);

    res.status(201).json({ message: "Book added", id: docRef.id, data: newBook });
  } catch (error) {
    next(error);
  }
};

export const getBooks = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const db = getDb();
    const snapshot = await db.collection("Books").orderBy("title", "asc").get();
    const books: any[] = [];
    snapshot.forEach(doc => books.push({ id: doc.id, ...doc.data() }));
    res.status(200).json({ message: "Books retrieved", data: books });
  } catch (error) {
    next(error);
  }
};

export const getBookById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const db = getDb();
    const id = req.params.id;
    const docRef = db.collection("Books").doc(id);
    const docSnap = await docRef.get();

    if (!docSnap.exists) return res.status(404).json({ message: "Book not found" });
    res.status(200).json({ id: docSnap.id, ...docSnap.data() });
  } catch (error) {
    next(error);
  }
};

export const updateBook = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const db = getDb();
    const id = req.params.id;
    const { title, author, year } = req.body;

    const docRef = db.collection("Books").doc(id);
    const docSnap = await docRef.get();
    if (!docSnap.exists) return res.status(404).json({ message: "Book not found" });

    await docRef.update({ title, author, year, updatedAt: new Date().toISOString() });
    res.status(200).json({ message: "Book updated", id });
  } catch (error) {
    next(error);
  }
};

export const deleteBook = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const db = getDb();
    const id = req.params.id;

    const docRef = db.collection("Books").doc(id);
    const docSnap = await docRef.get();
    if (!docSnap.exists) return res.status(404).json({ message: "Book not found" });

    await docRef.delete();
    res.status(200).json({ message: "Book deleted", id });
  } catch (error) {
    next(error);
  }
};
