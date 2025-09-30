import 'vue-loading-overlay/dist/css/index.css';
import './assets/main.css';
import { createApp } from 'vue';
import App from './views/App.vue';
import router from './router/router';

const app = createApp(App);
app.use(router);

app.mount('#app');
