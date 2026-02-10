<template>
  <div class="card">
    <img :src="image" :alt="name" class="card-img">

    <div class="card-info">
      <h3>{{ name }}</h3>
      <p class="price">$ {{ price }}</p>
      <button @click="verDetalle">Ver Detalles</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductCard',
  props: {
    name: String,
    price: Number,
    image: String // Agregamos la prop para la imagen
  },
  methods: {
    verDetalle () {
      alert('Has seleccionado: ' + this.name)
    }
  }
}
</script>

<style scoped>
.card {
  border: 1px solid #ddd;
  border-radius: 8px;
  width: 220px;
  padding: 15px;
  background: white;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
}
.card-img {
  width: 100px;
  height: 100px;
  object-fit: contain; /* Esto hace que la imagen no se deforme */
  margin-bottom: 10px;
}
h3 {
  font-size: 1rem;
  margin: 10px 0;
  height: 40px; /* Altura fija para alinear títulos largos */
  overflow: hidden;
}
.price {
  font-weight: bold;
  color: #42b983;
  font-size: 1.2rem;
}
button {
  background-color: #2c3e50;
  color: white;
  border: none;
  padding: 8px 15px;
  cursor: pointer;
  border-radius: 4px;
}
button:hover {
  background-color: #42b983;
}
</style>
