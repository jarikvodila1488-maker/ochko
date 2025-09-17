<template>
  <div class="doctors">
    <h1>👩‍⚕️ Наши врачи</h1>
    
    <div class="search">
      <input v-model="searchQuery" placeholder="Поиск врачей..." class="search-input">
    </div>

    <div class="doctors-list">
      <div v-for="doctor in filteredDoctors" :key="doctor.id" class="doctor-card">
        <div class="doctor-photo">
          <img :src="doctor.photo || '/api/placeholder/100/100?doctor=' + doctor.id" :alt="doctor.name">
        </div>
        <div class="doctor-info">
          <h3>{{ doctor.name }}</h3>
          <p>Специальность: {{ doctor.specialty }}</p>
          <p>Опыт: {{ doctor.experience }} лет</p>
          <p>Кабинет: {{ doctor.room }}</p>
          <p>График: {{ doctor.schedule }}</p>
          <p>Телефон: {{ doctor.phone }}</p>
          <p>Email: {{ doctor.email }}</p>
        </div>
      </div>
    </div>

    <div v-if="loading" class="loading">Загрузка... 🌸</div>
    <div v-if="error" class="error">Ошибка загрузки: {{ error }}</div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'DoctorsView',
  data() {
    return {
      doctors: [],
      searchQuery: '',
      loading: true,
      error: null
    }
  },
  computed: {
    filteredDoctors() {
      if (!this.searchQuery) return this.doctors;
      return this.doctors.filter(doctor =>
        doctor.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    }
  },
  async mounted() {
    try {
      const response = await axios.get('http://localhost:3000/api/doctors');
      this.doctors = response.data;
      this.loading = false;
    } catch (err) {
      this.error = err.message;
      this.loading = false;
    }
  }
}
</script>

<style scoped>
.doctors {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.search {
  margin: 20px 0;
}

.search-input {
  padding: 10px;
  width: 300px;
  border: 2px solid #ffb6c1;
  border-radius: 25px;
  font-size: 16px;
}

.doctors-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.doctor-card {
  background: white;
  padding: 20px;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(255, 182, 193, 0.3);
  display: flex;
  gap: 15px;
  transition: transform 0.3s ease;
}

.doctor-card:hover {
  transform: translateY(-5px);
}

.doctor-photo img {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #ffb6c1;
}

.doctor-info h3 {
  color: #ff85a1;
  margin: 0 0 10px 0;
}

.doctor-info p {
  margin: 5px 0;
  color: #666;
}

.loading, .error {
  text-align: center;
  padding: 40px;
  font-size: 18px;
}

.error {
  color: #ff6b6b;
}
</style>