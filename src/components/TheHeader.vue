<template>
  <header :class="{ 'header-dark': isDarkMode }" class="header">
    <div class="header-content">
      <h1>Mi Tienda Vue</h1>
      <button @click="toggleTheme" class="theme-btn">
        {{ isDarkMode ? '☀️ Modo Claro' : '🌙 Modo Oscuro' }}
      </button>
    </div>
  </header>
</template>

<script>
export default {
  name: 'TheHeader',
  computed: {
    isDarkMode () {
      return this.$store.getters.isDarkMode
    }
  },
  methods: {
    toggleTheme () {
      this.$store.commit('TOGGLE_THEME')
    }
  }
}
</script>

<style scoped>
.header {
  background-color: #42b983; /* Verde original */
  color: white;
  padding: 1rem;
  transition: background-color 0.3s;
}
.header-dark {
  background-color: #1a1a1a; /* Negro para modo oscuro */
  border-bottom: 1px solid #333;
}
.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}
.theme-btn {
  background: transparent;
  border: 1px solid white;
  color: white;
  padding: 5px 10px;
  border-radius: 20px;
  cursor: pointer;
  font-weight: bold;
}
.theme-btn:hover {
  background-color: rgba(255, 255, 255, 0.2);
}
</style>
