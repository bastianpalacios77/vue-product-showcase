import { createStore } from 'vuex'
import axios from 'axios'

export default createStore({
  state: {
    products: [],
    selectedCategory: 'all',
    darkMode: false // 1. Nuevo estado para el modo oscuro
  },
  getters: {
    filteredProducts (state) {
      if (state.selectedCategory === 'all') {
        return state.products
      }
      return state.products.filter(product => product.category === state.selectedCategory)
    },
    categories (state) {
      const categories = state.products.map(p => p.category)
      return ['all', ...new Set(categories)]
    },
    // Getter para saber si es oscuro
    isDarkMode (state) {
      return state.darkMode
    }
  },
  mutations: {
    SET_PRODUCTS (state, products) {
      state.products = products
    },
    SET_CATEGORY (state, category) {
      state.selectedCategory = category
    },
    // 2. Nueva mutación para cambiar el modo
    TOGGLE_THEME (state) {
      state.darkMode = !state.darkMode
    }
  },
  actions: {
    async fetchProducts ({ commit }) {
      try {
        const response = await axios.get('https://fakestoreapi.com/products')
        commit('SET_PRODUCTS', response.data)
      } catch (error) {
        console.error(error)
      }
    }
  }
})
