<template>
  <div>
    <section class="hero">
      <div class="hero-content">
        <h1>Online Piano Lessons for All Ages</h1>
        <p>
          Personalized 1-on-1 lessons to help you read music, play your favorite pieces,
          and build confident technique.
        </p>
        <RouterLink to="/support" class="btn">
          Book a Free Intro Lesson
        </RouterLink>
      </div>
    </section>

    <section class="section">
      <h2>Why Learn with Grace Notes?</h2>
      <div class="grid">
        <div class="card">
          <h3>Beginner Friendly</h3>
          <p>Step-by-step lessons starting from rhythm, notes, and hand position.</p>
        </div>
        <div class="card">
          <h3>Flexible Scheduling</h3>
          <p>Evening and weekend slots for busy students and parents.</p>
        </div>
        <div class="card">
          <h3>Progress Tracking</h3>
          <p>Lesson notes, practice plans, and clear goals after every session.</p>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <h2>Lesson Options</h2>
      <div class="grid">
        <div class="card">
          <h3>30-Minute Lesson</h3>
          <p>Perfect for young beginners and tight schedules.</p>
        </div>
        <div class="card">
          <h3>45-Minute Lesson</h3>
          <p>Balanced time for warm-ups, pieces, and theory.</p>
        </div>
        <div class="card">
          <h3>60-Minute Lesson</h3>
          <p>Ideal for advanced students preparing for exams and recitals.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>
