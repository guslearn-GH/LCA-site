<template>
  <div>
    <section class="section">
      <h1>Support &amp; Contact</h1>
      <p>
        If you have questions about lessons, scheduling, or billing, use the form below
        or send an email.
      </p>
    </section>

    <section class="section">
      <div class="two-column">
        <div>
          <h2>Contact Details</h2>
          <ul class="list">
            <li>Email: lessons@example.com</li>
            <li>Phone: (555) 123-4567</li>
            <li>Location: Online via Zoom</li>
          </ul>

          <h2>Support Topics</h2>
          <ul class="list">
            <li>Rescheduling or canceling a lesson</li>
            <li>Technical issues with video lessons</li>
            <li>Questions about practice assignments</li>
          </ul>
        </div>

        <div>
          <h2>Send a Message</h2>
          <form class="support-form" @submit.prevent="onSubmit">
            <label>
              Name
              <input v-model="form.name" type="text" required />
            </label>
            <label>
              Email
              <input v-model="form.email" type="email" required />
            </label>
            <label>
              Topic
              <select v-model="form.topic">
                <option>General question</option>
                <option>Schedule change</option>
                <option>Technical issue</option>
                <option>New student inquiry</option>
              </select>
            </label>
            <label>
              Message
              <textarea v-model="form.message" rows="5" required></textarea>
            </label>
            <button type="submit" class="btn">Submit</button>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';

interface SupportForm {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const form = reactive<SupportForm>({
  name: '',
  email: '',
  topic: 'General question',
  message: ''
});

const onSubmit = (): void => {
  alert('Form submitted (demo only).');
};
</script>
