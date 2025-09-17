<template>
  <div class="register">
    <div class="container">
      <h1>🌸 Регистрация</h1>
      <form @submit.prevent="register">
        <input v-model="username" placeholder="Имя пользователя" required>
        <input v-model="email" type="email" placeholder="Email" required>
        <input v-model="password" type="password" placeholder="Пароль" required>
        <button type="submit">Зарегистрироваться</button>
      </form>
      <p>Уже есть аккаунт? <router-link to="/login">Войти</router-link></p>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'RegisterView',
  data() {
    return {
      username: '',
      email: '',
      password: ''
    }
  },
  methods: {
  async register() {
    try {
      await axios.post('http://localhost:3000/api/register', {
        username: this.username,
        email: this.email,
        password: this.password
      });
      
      alert('Регистрация успешна! Теперь войдите.');
      this.$router.push('/login');
    } catch (error) {
      alert('Ошибка регистрации: ' + error.response.data.error);
    }
  }
}
}
</script>

<style scoped>
.register {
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