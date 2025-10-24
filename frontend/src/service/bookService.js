const API_URL = 'http://localhost:3000/Books';

export const getBooks = async () => (await fetch(API_URL)).json();
export const getBookById = async (id) => (await fetch(`${API_URL}/${id}`)).json();
export const createBook = async (book) => await fetch(API_URL, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(book) });
export const updateBook = async (id, book) => await fetch(`${API_URL}/${id}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(book) });
export const deleteBook = async (id) => await fetch(`${API_URL}/${id}`, { method:'DELETE' });
