<template>
  <div class="app-root">
    <header class="header">
      <div class="logo">Grace Notes Piano</div>
      <nav class="nav">
        <RouterLink
          to="/"
          class="nav-link"
          active-class="nav-link-active"
        >
          Home
        </RouterLink>
        <RouterLink
          to="/support"
          class="nav-link"
          active-class="nav-link-active"
        >
          Support
        </RouterLink>
      </nav>
    </header>

    <main class="main">
      <slot />
    </main>

    <footer class="footer">
      <p>
        © 2025 Grace Notes Piano Studio ·
        <RouterLink to="/support" class="footer-link">
          Contact &amp; Support
        </RouterLink>
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>
