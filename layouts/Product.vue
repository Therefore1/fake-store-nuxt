<template>
  <div>
    <header class="bg-white shadow-sm">
      <nav class="container mx-auto flex p-4">
        <NuxtLink to="/products" class="btn font-bold">Products</NuxtLink>
      </nav>
    </header>
    <main class="container mx-auto p-4">
      <slot />
    </main>
    <footer class="container mx-auto flex gap-4 border-t p-4">
      <NuxtLink to="/">Home</NuxtLink>
      <NuxtLink to="/about">About</NuxtLink>
    </footer>
  </div>
</template>
