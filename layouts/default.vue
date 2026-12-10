<template>
  <div>
    <header class="bg-white shadow-sm">
      <nav class="container mx-auto flex items-center justify-between p-4">
        <NuxtLink to="/" class="btn font-bold">Fake Store</NuxtLink>
        <ul class="flex gap-4">
          <li><NuxtLink to="/">Home</NuxtLink></li>
          <li><NuxtLink to="/about">About</NuxtLink></li>
          <li><NuxtLink to="/products">Products</NuxtLink></li>
        </ul>
      </nav>
    </header>
    <main class="container mx-auto p-4">
      <slot />
    </main>
  </div>
</template>

<style scoped>
li .router-link-exact-active {
  color: #12b488;
}
</style>
