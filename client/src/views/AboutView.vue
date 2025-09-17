<template>
  <div class="about">
    <h1>🍄 О нашей поликлинике</h1>
    <p>Самая милая поликлиника в мире! 🌸</p>
    <div class="gallery">
      <img v-for="i in 5" :key="i" :src="'http://localhost:3000/api/placeholder/250/180?about=' + i" alt="Фото">
    </div>
  </div>
</template>

<script>
export default {
  name: 'AboutView'
}
</script>

<style scoped>
.about {
  text-align: center;
  padding: 20px;
}
.gallery {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  justify-content: center;
  margin: 20px 0;
}
.gallery img {
  width: 250px;
  height: 180px;
  border-radius: 10px;
}
</style>
EOF