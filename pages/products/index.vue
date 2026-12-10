<script setup>
definePageMeta({ layout: 'product' })

const { data: products, error } = await useFetch('https://fakestoreapi.com/products')
if (error.value) throw error.value
</script>

<template>
  <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    <ProductCard v-for="product in products" :key="product.id" :product="product" />
  </div>
</template>
