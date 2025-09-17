<template>
  <div class="patients">
    <h1>👨‍⚕️ Наши пациенты</h1>
    
    <div class="search">
      <input v-model="searchQuery" placeholder="Поиск пациентов..." class="search-input">
    </div>

    <div class="patients-list">
      <div v-for="patient in filteredPatients" :key="patient.id" class="patient-card">
        <div class="patient-photo">
          <img :src="patient.photo || '/api/placeholder/100/100?patient=' + patient.id" :alt="patient.full_name">
        </div>
        <div class="patient-info">
          <h3>{{ patient.full_name }}</h3>
          <p>Дата рождения: {{ patient.birth_date }}</p>
          <p>Мед. карта: {{ patient.medical_card }}</p>
          <p>Адрес: {{ patient.address }}</p>
          <p>Телефон: {{ patient.phone }}</p>
          <p>Email: {{ patient.email }}</p>
          <p>Дата регистрации: {{ patient.registration_date }}</p>
          <p>Последний визит: {{ patient.last_visit }}</p>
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
  name: 'PatientsView',
  data() {
    return {
      patients: [],
      searchQuery: '',
      loading: true,
      error: null
    }
  },
  computed: {
    filteredPatients() {
      if (!this.searchQuery) return this.patients;
      return this.patients.filter(patient =>
        patient.full_name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        patient.medical_card.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    }
  },
  async mounted() {
    try {
      const response = await axios.get('http://localhost:3000/api/patients');
      this.patients = response.data;
      this.loading = false;
    } catch (err) {
      this.error = err.message;
      this.loading = false;
    }
  }
}
</script>

<style scoped>
.patients {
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

.patients-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.patient-card {
  background: white;
  padding: 20px;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(255, 182, 193, 0.3);
  display: flex;
  gap: 15px;
  transition: transform 0.3s ease;
}

.patient-card:hover {
  transform: translateY(-5px);
}

.patient-photo img {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #ffb6c1;
}

.patient-info h3 {
  color: #ff85a1;
  margin: 0 0 10px 0;
}

.patient-info p {
  margin: 5px 0;
  color: #666;
  font-size: 14px;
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