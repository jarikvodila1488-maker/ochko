<template>
  <div class="home">
    <div class="container">
      <div class="emoji">🏥💖🌸</div>
      <h1>Добро пожаловать в нашу Поликлинику!</h1>
      <p>Мы заботимся о вашем здоровье с любовью и нежностью! ✨</p>
      
      <div class="gallery">
        <img src="/images/main1.jpg" alt="Наша поликлиника" class="gallery-img">
        <img src="/images/main2.jpg" alt="Уютные кабинеты" class="gallery-img">
        <img src="/images/main3.jpg" alt="Заботливые врачи" class="gallery-img">
      </div>
      
      <div class="menu">
        <router-link to="/doctors" class="menu-link">👩‍⚕️ Наши врачи</router-link>
        <router-link to="/patients" class="menu-link">👨‍⚕️ Наши пациенты</router-link>
        <router-link to="/about" class="menu-link">🍄 О поликлинике</router-link>
        <router-link to="/contacts" class="menu-link">📞 Контакты</router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView'
}
</script>

<style scoped>
.home {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.container {
  max-width: 800px;
  background: white;
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(255, 182, 193, 0.3);
  text-align: center;
}

.emoji {
  font-size: 3em;
  margin-bottom: 20px;
}

h1 {
  color: #ff85a1;
  margin-bottom: 15px;
  font-size: 2.5em;
}

.gallery {
  display: flex;
  gap: 15px;
  margin: 30px 0;
  justify-content: center;
  flex-wrap: wrap;
}

.gallery-img {
  width: 300px;
  height: 200px;
  border-radius: 15px;
  object-fit: cover;
  border: 3px solid #ffb6c1;
}

.menu {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin: 30px 0;
}

.menu-link {
  display: block;
  padding: 15px 25px;
  background: #ffb6c1;
  color: white;
  text-decoration: none;
  border-radius: 50px;
  font-size: 1.1em;
  transition: all 0.3s ease;
}

.menu-link:hover {
  background: #ff85a1;
  transform: translateY(-2px);
}
</style>