<template>
  <div class="product-list">
    <h2>Nuestros Productos</h2>

    <div class="filters" v-if="!loading">
      <button
        v-for="category in categories"
        :key="category"
        @click="filterProducts(category)"
        :class="{ active: currentCategory === category }"
      >
        {{ category.toUpperCase() }}
      </button>
    </div>

    <div class="grid" v-if="filteredProducts.length > 0">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :name="product.title"
        :price="product.price"
        :image="product.image"
      />
    </div>

    <p v-else>Cargando productos...</p>
  </div>
</template>

<script>
import ProductCard from './ProductCard.vue'

export default {
  name: 'ProductList',
  components: { ProductCard },
  computed: {
    // Traemos los datos inteligentes desde Vuex
    filteredProducts () {
      return this.$store.getters.filteredProducts
    },
    categories () {
      return this.$store.getters.categories
    },
    currentCategory () {
      return this.$store.state.selectedCategory
    }
  },
  methods: {
    // Cuando hacen clic, avisamos a la bodega que cambie la categoría
    filterProducts (category) {
      this.$store.commit('SET_CATEGORY', category)
    }
  },
  mounted () {
    this.$store.dispatch('fetchProducts')
  }
}
</script>

<style scoped>
.grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
}
.filters {
  margin-bottom: 20px;
}
button {
  margin: 5px;
  padding: 8px 15px;
  cursor: pointer;
  background-color: #eee;
  border: 1px solid #ccc;
  border-radius: 4px;
}
button.active {
  background-color: #42b983; /* Color verde si está seleccionado */
  color: white;
  border-color: #42b983;
}
button:hover {
  background-color: #ddd;
}
</style>
