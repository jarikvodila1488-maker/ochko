<template>
  <div class="contacts">
    <h1>📞 Контакты</h1>
    <p>Приходите к нам в гости! 🏩</p>
    <div class="gallery">
      <img v-for="i in 6" :key="i" :src="'http://localhost:3000/api/placeholder/220/160?contacts=' + i" alt="Фото">
    </div>
  </div>
</template>

<script>
export default {
  name: 'ContactsView'
}
</script>

<style scoped>
.contacts {
  text-align: center;
  padding: 20px;
}
.gallery {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  margin: 20px 0;
}
.gallery img {
  width: 220px;
  height: 160px;
  border-radius: 10px;
}
</style>
EOF