import 'bootstrap/dist/css/bootstrap.min.css'; // ✅ Bootstrap CSS
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 
import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index.ts';

createApp(App).use(router).mount('#app')
