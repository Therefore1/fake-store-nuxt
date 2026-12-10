<script setup>
defineProps(['product'])
</script>

<template>
  <article class="card min-w-0 text-center">
    <img :src="product.image" :alt="product.title" class="mx-auto max-h-[120px] max-w-[70px]">
    <h2 class="m-4 truncate font-bold text-gray-500">{{ product.title }}</h2>
    <NuxtLink :to="`/products/${product.id}`" class="btn my-4 block">View details</NuxtLink>
  </article>
</template>
