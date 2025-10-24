<template>
  <div class="container mt-4">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2>Library Books</h2>
      <router-link to="/add" class="btn btn-primary">+ Add Book</router-link>
    </div>

    <table class="table table-striped">
      <thead>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Year</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="book in sortedBooks()" :key="book.id">
          <td>{{ book.title }}</td>
          <td>{{ book.author }}</td>
          <td>{{ book.year }}</td>
          <td>
            <router-link :to="`/book/${book.id}`" class="btn btn-sm btn-info me-2">View</router-link>
            <router-link :to="`/edit/${book.id}`" class="btn btn-sm btn-warning me-2">Edit</router-link>
            <button class="btn btn-sm btn-danger" @click="handleDelete(book.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { getBooks, deleteBook } from "../service/bookService";

export default {
  name: 'BookList',
  setup() {
    const books = ref([]);
    const router = useRouter();

    const fetchBooks = async () => {
  try {
    const response = await getBooks();        // your API response object
    console.log('fetchBooks:', response);
    books.value = Array.isArray(response.data) ? response.data : [];
  } catch (err) {
    console.error(err);
    books.value = [];
  }
};

    const handleDelete = async (id) => {
      if (!confirm("Are you sure you want to delete this book?")) return;
      await deleteBook(id);
      await fetchBooks();
    };

    const sortedBooks = () => {
      return Array.isArray(books.value)
        ? [...books.value].sort((a, b) => a.title.localeCompare(b.title))
        : [];
    };

    onMounted(fetchBooks);

    return { books, sortedBooks, handleDelete, router };
  }
};
</script>


<style scoped>
.table {
  background-color: #fff;
  border-radius: 10px;
  overflow: hidden;
}
</style>
