<template>
  <div class="container mt-4">
    <h2>{{ isEdit ? 'Edit' : 'Add' }} Book</h2>
    <form @submit.prevent="submit">
      <div class="mb-3">
        <label>Title:</label>
        <input v-model="book.title" placeholder="Book Title" required class="form-control" />
      </div>
      <div class="mb-3">
        <label>Author:</label>
        <input v-model="book.author" placeholder="Author" required class="form-control" />
      </div>
      <div class="mb-3">
        <label>Year:</label>
        <input type="number" v-model.number="book.year" placeholder="Year" required class="form-control" />
      </div>
      <button type="submit" class="btn btn-success">{{ isEdit ? 'Update' : 'Add' }} Book</button>
    </form>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { createBook, getBookById, updateBook } from '../service/bookService';



export default {
  name: 'BookForm',
  setup() {
    const router = useRouter();
    const route = useRoute();
    const isEdit = ref(false);
    const book = ref({ title: '', author: '', year: 0 });

    onMounted(async () => {
      if (route.params.id) {
        isEdit.value = true;
        const data = await getBookById(route.params.id);
        book.value = data;
      }
    });

    const submit = async () => {
      if (isEdit.value) {
        await updateBook(route.params.id, book.value);
      } else {
        await createBook(book.value);
      }
      router.push('/');
    };

    return { book, submit, isEdit };
  },
};
</script>

<style scoped>
form div {
  margin-bottom: 10px;
}
label {
  font-weight: bold;
}
</style>
