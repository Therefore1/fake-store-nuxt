<script setup>
defineProps(['product'])
</script>

<template>
  <article class="card grid gap-10 md:grid-cols-2">
    <div class="p-7">
      <img :src="product.image" :alt="product.title" class="mx-auto my-7 w-full max-w-[400px]">
    </div>
    <div class="p-7">
      <h1 class="my-7 text-4xl">{{ product.title }}</h1>
      <p class="my-7 text-xl">Price - ${{ product.price }}</p>
      <p class="my-7 text-xl">Product category : {{ product.category }}</p>
      <h2 class="mb-4 border-b-2 pb-2 font-bold">Product description :</h2>
      <p class="my-7">{{ product.description }}</p>
    </div>
  </article>
</template>
