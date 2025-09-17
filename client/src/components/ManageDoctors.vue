<template>
  <div class="manage-doctors">
    <h2>👩‍⚕️ Управление врачами</h2>
    
    <button @click="showAddForm = true" class="add-btn">➕ Добавить врача</button>

    <!-- Форма добавления -->
    <div v-if="showAddForm" class="modal">
      <div class="modal-content">
        <h3>{{ editingDoctor ? 'Редактировать' : 'Добавить' }} врача</h3>
        <form @submit.prevent="saveDoctor">
          <input v-model="currentDoctor.name" placeholder="Имя" required>
          <input v-model="currentDoctor.specialty" placeholder="Специальность" required>
          <input v-model="currentDoctor.experience" type="number" placeholder="Опыт работы" required>
          <input v-model="currentDoctor.phone" placeholder="Телефон" required>
          <input v-model="currentDoctor.email" type="email" placeholder="Email" required>
          <input v-model="currentDoctor.room" placeholder="Кабинет" required>
          <input v-model="currentDoctor.schedule" placeholder="График работы">
          
          <div class="form-actions">
            <button type="submit">{{ editingDoctor ? 'Обновить' : 'Добавить' }}</button>
            <button type="button" @click="cancelEdit">Отмена</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Таблица врачей -->
    <div class="doctors-table">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Имя</th>
            <th>Специальность</th>
            <th>Опыт</th>
            <th>Кабинет</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="doctor in doctors" :key="doctor.id">
            <td>{{ doctor.id }}</td>
            <td>{{ doctor.name }}</td>
            <td>{{ doctor.specialty }}</td>
            <td>{{ doctor.experience }} лет</td>
            <td>{{ doctor.room }}</td>
            <td>
              <button @click="editDoctor(doctor)" class="edit-btn">✏️</button>
              <button @click="deleteDoctor(doctor.id)" class="delete-btn">🗑️</button>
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
  name: 'ManageDoctors',
  data() {
    return {
      doctors: [],
      showAddForm: false,
      editingDoctor: null,
      currentDoctor: {
        name: '',
        specialty: '',
        experience: '',
        phone: '',
        email: '',
        room: '',
        schedule: ''
      }
    }
  },
  async mounted() {
    await this.loadDoctors();
  },
  methods: {
    async loadDoctors() {
      try {
        const response = await axios.get('http://localhost:3000/api/doctors');
        this.doctors = response.data;
      } catch (error) {
        alert('Ошибка загрузки врачей');
      }
    },
    editDoctor(doctor) {
      this.editingDoctor = doctor;
      this.currentDoctor = { ...doctor };
      this.showAddForm = true;
    },

    cancelEdit() {
      this.showAddForm = false;
      this.editingDoctor = null;
      this.currentDoctor = {
        name: '',
        specialty: '',
        experience: '',
        phone: '',
        email: '',
        room: '',
        schedule: ''
      };
    },

    async saveDoctor() {
      try {
        if (this.editingDoctor) {
          // Обновление
          await axios.put(`http://localhost:3000/api/doctors/${this.editingDoctor.id}`, this.currentDoctor);
          alert('Врач обновлён!');
        } else {
          // Добавление
          await axios.post('http://localhost:3000/api/doctors', this.currentDoctor);
          alert('Врач добавлен!');
        }
        
        this.cancelEdit();
        await this.loadDoctors();
      } catch (error) {
        alert('Ошибка сохранения: ' + error.response?.data?.error);
      }
    },

    async deleteDoctor(id) {
      if (confirm('Удалить врача?')) {
        try {
          await axios.delete(`http://localhost:3000/api/doctors/${id}`);
          alert('Врач удалён!');
          await this.loadDoctors();
        } catch (error) {
          alert('Ошибка удаления: ' + error.response?.data?.error);
        }
      }
    }
  }
}
</script>

<style scoped>
.manage-doctors {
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

.doctors-table {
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