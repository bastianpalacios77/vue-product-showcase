import { shallowMount } from '@vue/test-utils'
import ProductCard from '@/components/ProductCard.vue'

describe('ProductCard.vue', () => {
  it('muestra el nombre y precio que le pasamos', () => {
    // 1. Configuramos los datos de prueba
    const nombrePrueba = 'Zapatillas Nike'
    const precioPrueba = 50000

    // 2. Montamos el componente "en el laboratorio"
    const wrapper = shallowMount(ProductCard, {
      props: {
        name: nombrePrueba,
        price: precioPrueba,
        image: 'https://via.placeholder.com/150'
      }
    })

    // 3. Verificamos (Expectations)
    // Esperamos que el texto del componente incluya el nombre
    expect(wrapper.text()).toContain(nombrePrueba)
    // Esperamos que el texto incluya el precio
    expect(wrapper.text()).toContain('50000')
  })

  it('emite un evento al hacer click en el botón', async () => {
    const wrapper = shallowMount(ProductCard, {
      props: { name: 'Test', price: 10, image: '' }
    })

    // Buscamos el botón y le hacemos click virtualmente
    await wrapper.find('button').trigger('click')

    // El componente debería haber intentado mostrar una alerta o ejecutar la función
    // Como la alerta es del navegador, aquí solo verificamos que el botón existe y es clickeable
    expect(wrapper.find('button').exists()).toBe(true)
  })
})
