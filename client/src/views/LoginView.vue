<template>
  <div class="login">
    <div class="container">
      <h1>🔐 Вход</h1>
      <form @submit.prevent="login">
        <input v-model="username" placeholder="Имя пользователя" required>
        <input v-model="password" type="password" placeholder="Пароль" required>
        <button type="submit">Войти</button>
      </form>
      <p>Нет аккаунта? <router-link to="/register">Зарегистрироваться</router-link></p>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'LoginView',
  data() {
    return {
      username: '',
      password: ''
    }
  },
  methods: {
  async login() {
    try {
      const response = await axios.post('http://localhost:3000/api/login', {
        username: this.username,
        password: this.password
      });
      
      localStorage.setItem('user', JSON.stringify(response.data));
      
      // Отправляем событие об обновлении пользователя
      window.dispatchEvent(new CustomEvent('userUpdated'));
      
      this.$router.push('/');
    } catch (error) {
      alert('Ошибка входа: ' + (error.response?.data?.error || 'Неизвестная ошибка'));
    }
  }
}
}
</script>

<style scoped>
.login {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  padding: 20px;
}

.container {
  background: white;
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(255, 182, 193, 0.3);
  text-align: center;
  max-width: 400px;
  width: 100%;
}

input {
  display: block;
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border: 2px solid #ffb6c1;
  border-radius: 25px;
  font-size: 16px;
}

button {
  background: #ff85a1;
  color: white;
  padding: 12px 30px;
  border: none;
  border-radius: 25px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 15px;
}

button:hover {
  background: #ff6b8b;
}
</style>