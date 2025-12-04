<template>
  <div class="error-page">
    <section class="error-section">
      <h1>404 – This page is off-key</h1>
      <p>
        The page you’re looking for isn’t in our songbook. It may have been moved,
        renamed, or never existed.
      </p>
      <div class="error-actions">
        <RouterLink to="/" class="btn">Go to Home</RouterLink>
        <RouterLink to="/support" class="btn btn-secondary">Contact Support</RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>
