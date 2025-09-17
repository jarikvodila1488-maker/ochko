<template>
  <div class="manage-patients">
    <h2>👨‍⚕️ Управление пациентами</h2>
    
    <button @click="showAddForm = true" class="add-btn">➕ Добавить пациента</button>

    <!-- Форма добавления -->
    <div v-if="showAddForm" class="modal">
      <div class="modal-content">
        <h3>{{ editingPatient ? 'Редактировать' : 'Добавить' }} пациента</h3>
        <form @submit.prevent="savePatient">
          <input v-model="currentPatient.full_name" placeholder="ФИО" required>
          <input v-model="currentPatient.birth_date" type="date" placeholder="Дата рождения">
          <input v-model="currentPatient.address" placeholder="Адрес">
          <input v-model="currentPatient.phone" placeholder="Телефон" required>
          <input v-model="currentPatient.email" type="email" placeholder="Email">
          <input v-model="currentPatient.medical_card" placeholder="Мед. карта">
          
          <div class="form-actions">
            <button type="submit">{{ editingPatient ? 'Обновить' : 'Добавить' }}</button>
            <button type="button" @click="cancelEdit">Отмена</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Таблица пациентов -->
    <div class="patients-table">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>ФИО</th>
            <th>Телефон</th>
            <th>Мед. карта</th>
            <th>Дата регистрации</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="patient in patients" :key="patient.id">
            <td>{{ patient.id }}</td>
            <td>{{ patient.full_name }}</td>
            <td>{{ patient.phone }}</td>
            <td>{{ patient.medical_card }}</td>
            <td>{{ patient.registration_date }}</td>
            <td>
              <button @click="editPatient(patient)" class="edit-btn">✏️</button>
              <button @click="deletePatient(patient.id)" class="delete-btn">🗑️</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'ManagePatients',
  data() {
    return {
      patients: [],
      showAddForm: false,
      editingPatient: null,
      currentPatient: {
        full_name: '',
        birth_date: '',
        address: '',
        phone: '',
        email: '',
        medical_card: ''
      }
    }
  },
  async mounted() {
    await this.loadPatients();
  },
  methods: {
    async loadPatients() {
      try {
        const response = await axios.get('http://localhost:3000/api/patients');
        this.patients = response.data;
      } catch (error) {
        alert('Ошибка загрузки пациентов');
      }
    },

    editPatient(patient) {
      this.editingPatient = patient;
      this.currentPatient = { ...patient };
      this.showAddForm = true;
    },
    cancelEdit() {
      this.showAddForm = false;
      this.editingPatient = null;
      this.currentPatient = {
        full_name: '',
        birth_date: '',
        address: '',
        phone: '',
        email: '',
        medical_card: ''
      };
    },

    async savePatient() {
      try {
        if (this.editingPatient) {
          // Обновление
          await axios.put(`http://localhost:3000/api/patients/${this.editingPatient.id}`, this.currentPatient);
          alert('Пациент обновлён!');
        } else {
          // Добавление
          await axios.post('http://localhost:3000/api/patients', this.currentPatient);
          alert('Пациент добавлен!');
        }
        
        this.cancelEdit();
        await this.loadPatients();
      } catch (error) {
        alert('Ошибка сохранения: ' + error.response?.data?.error);
      }
    },

    async deletePatient(id) {
      if (confirm('Удалить пациента?')) {
        try {
          await axios.delete(`http://localhost:3000/api/patients/${id}`);
          alert('Пациент удалён!');
          await this.loadPatients();
        } catch (error) {
          alert('Ошибка удаления: ' + error.response?.data?.error);
        }
      }
    }
  }
}
</script>

<style scoped>
.manage-patients {
  padding: 20px;
}

.add-btn {
  background: #4CAF50;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  margin-bottom: 20px;
  cursor: pointer;
}

.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-content {
  background: white;
  padding: 30px;
  border-radius: 10px;
  max-width: 500px;
  width: 100%;
  max-height: 80vh;
  overflow-y: auto;
}

.modal-content input {
  width: 100%;
  padding: 10px;
  margin: 5px 0;
  border: 1px solid #ddd;
  border-radius: 5px;
}

.form-actions {
  margin-top: 15px;
  display: flex;
  gap: 10px;
}

.patients-table {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

th, td {
  border: 1px solid #ddd;
  padding: 12px;
  text-align: left;
}

th {
  background-color: #ffb6c1;
  color: white;
}

tr:nth-child(even) {
  background-color: #f9f9f9;
}

.edit-btn {
  background: #2196F3;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 3px;
  cursor: pointer;
  margin-right: 5px;
}

.delete-btn {
  background: #f44336;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 3px;
  cursor: pointer;
}
</style>