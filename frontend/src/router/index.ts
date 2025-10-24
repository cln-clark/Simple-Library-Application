import { createRouter, createWebHistory } from "vue-router";
import BookList from "../components/BookList.vue";
import BookForm from "../components/BookForm.vue";
import BookDetails from "../components/BookDetails.vue";

const routes = [
  { path: "/", component: BookList },
  { path: "/add", component: BookForm },
  { path: "/edit/:id", component: BookForm },
  { path: "/book/:id", component: BookDetails }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
