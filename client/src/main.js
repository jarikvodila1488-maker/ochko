import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App);

// Добавляем глобальную шину событий
app.config.globalProperties.$eventBus = {
  listeners: {},
  $on(event, callback) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(callback);
  },
  $emit(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data));
    }
  }
};

app.use(router).mount('#app');