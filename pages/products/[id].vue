<script setup>
definePageMeta({ layout: 'product' })

const route = useRoute()
const { data: product, error } = await useFetch(`https://fakestoreapi.com/products/${route.params.id}`)
if (error.value) throw error.value
if (!product.value?.id) {
  throw createError({ statusCode: 404, statusMessage: 'Product does not exist', fatal: true })
}
</script>

<template>
  <ProductDetails :product="product" />
</template>
