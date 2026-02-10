<template>
  <div id="app" :class="{ 'dark-theme': isDarkMode }">
    <TheHeader />
    <main class="main-content">
      <ProductList />
    </main>
    <TheFooter />
  </div>
</template>

<script>
import TheHeader from './components/TheHeader.vue'
import TheFooter from './components/TheFooter.vue'
import ProductList from './components/ProductList.vue'

export default {
  name: 'App',
  components: {
    TheHeader,
    TheFooter,
    ProductList
  },
  computed: {
    isDarkMode () {
      return this.$store.getters.isDarkMode
    }
  }
}
</script>

<style>
/* 1. Definimos los colores por defecto (Modo Claro) */
:root {
  --bg-color: #ffffff;
  --text-color: #2c3e50;
  --card-bg: #ffffff;
  --card-border: #ddd;
}

/* 2. Definimos los estilos globales */
body {
  margin: 0;
  background-color: var(--bg-color);
  color: var(--text-color);
  transition: background-color 0.3s, color 0.3s;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  text-align: center;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1; /* Esto empuja el footer hacia abajo */
  padding: 20px;
}

/* 3. Estilos Mágicos para el Modo Oscuro */
.dark-theme {
  --bg-color: #121212;
  --text-color: #e0e0e0;
  --card-bg: #1e1e1e;
  --card-border: #333;
}

/* Aplicamos las variables a los componentes hijos globalmente */
.dark-theme .product-card,
.dark-theme .card {
  background-color: var(--card-bg) !important;
  border-color: var(--card-border) !important;
  color: var(--text-color);
}

.dark-theme button {
  border: 1px solid #444;
}
</style>
