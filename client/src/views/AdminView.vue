<template>
  <div class="admin">
    <h1 v-if="user">👑 Панель администратора - {{ user.username }}</h1>
    
    <div v-if="user && user.role === 'admin'">
      <div class="admin-tabs">
        <button @click="currentTab = 'doctors'" :class="{ active: currentTab === 'doctors' }">
          👩‍⚕️ Врачи
        </button>
        <button @click="currentTab = 'patients'" :class="{ active: currentTab === 'patients' }">
          👨‍⚕️ Пациенты
        </button>
      </div>

      <div class="tab-content">
        <ManageDoctors v-if="currentTab === 'doctors'" />
        <ManagePatients v-if="currentTab === 'patients'" />
      </div>
    </div>
    
    <div v-else>
      <p>⛔ Доступ запрещен! Требуются права администратора.</p>
      <router-link to="/login">🔐 Войти как администратор</router-link>
    </div>
  </div>
</template>

<script>
import ManageDoctors from '@/components/ManageDoctors.vue';
import ManagePatients from '@/components/ManagePatients.vue';

export default {
  name: 'AdminView',
  components: {
    ManageDoctors,
    ManagePatients
  },
  data() {
    return {
      user: null,
      currentTab: 'doctors'
    }
  },
  mounted() {
    this.loadUser();
  },
  methods: {
    loadUser() {
      const userData = localStorage.getItem('user');
      if (userData) {
        this.user = JSON.parse(userData);
      }
    }
  }
}
</script>

<style scoped>
.admin-tabs {
  display: flex;
  margin: 20px 0;
  gap: 10px;
}

.admin-tabs button {
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  background: #e0e0e0;
}

.admin-tabs button.active {
  background: #ff85a1;
  color: white;
}

.tab-content {
  border: 1px solid #ddd;
  border-radius: 5px;
  padding: 20px;
}
</style>