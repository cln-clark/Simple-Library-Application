<template>
  <div class="container mt-4" v-if="book">
    <h2>Book Details</h2>
    <ul class="list-group mt-3">
      <li class="list-group-item"><strong>Title:</strong> {{ book.title }}</li>
      <li class="list-group-item"><strong>Author:</strong> {{ book.author }}</li>
      <li class="list-group-item"><strong>Year:</strong> {{ book.year }}</li>
    </ul>
    <button class="btn btn-secondary mt-3" @click="router.push('/')">Back</button>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getBookById } from '../service/bookService';


export default {
  name: 'BookDetails',
  setup() {
    const route = useRoute();
    const router = useRouter();
    const book = ref(null);

    onMounted(async () => {
      const data = await getBookById(route.params.id);
      book.value = data;
    });

    return { book, router };
  },
};
</script>
