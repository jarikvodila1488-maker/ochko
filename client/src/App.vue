<template>
  <div id="app">
    <nav class="cute-nav">
      <router-link to="/">🏠 Главная</router-link>
      <router-link to="/doctors">👩‍⚕️ Врачи</router-link>
      <router-link to="/patients">👨‍⚕️ Пациенты</router-link>
      <router-link to="/about">🍄 О нас</router-link>
      <router-link to="/contacts">📞 Контакты</router-link>
      
      <template v-if="user">
        <span style="color: white;">Привет, {{ user.username }}! ({{ user.role }})</span>
        <button @click="logout" class="logout-btn">🚪 Выйти</button>
        
        <!-- Кнопка для админа -->
        <router-link v-if="user.role === 'admin'" to="/admin" class="admin-btn">👑 Админка</router-link>
      </template>
      <template v-else>
        <router-link to="/login">🔐 Войти</router-link>
        <router-link to="/register">🌸 Регистрация</router-link>
      </template>
    </nav>
    
    <main class="main-content">
      <router-view/>
    </main>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      user: null
    }
  },
  mounted() {
    this.loadUser();
    // Слушаем события обновления пользователя
    window.addEventListener('userUpdated', this.loadUser);
  },
  beforeUnmount() {
    window.removeEventListener('userUpdated', this.loadUser);
  },
  methods: {
    loadUser() {
      const userData = localStorage.getItem('user');
      if (userData) {
        this.user = JSON.parse(userData);
      } else {
        this.user = null;
      }
    },
    logout() {
      localStorage.removeItem('user');
      this.user = null;
      
      // Отправляем событие о выходе
      window.dispatchEvent(new CustomEvent('userUpdated'));
      
      this.$router.push('/');
    }
  }
}
</script>

<style>
/* ... остальные стили ... */

.logout-btn {
  background: #ff6b6b;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 20px;
  cursor: pointer;
  font-weight: bold;
  text-decoration: none;
  display: inline-block;
}

.logout-btn:hover {
  background: #ff5252;
}

.admin-btn {
  background: #ffd700;
  color: #333;
  padding: 10px 20px;
  border-radius: 20px;
  text-decoration: none;
  font-weight: bold;
}

.admin-btn:hover {
  background: #ffed4e;
}
</style>