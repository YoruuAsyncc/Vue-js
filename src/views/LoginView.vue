<script setup lang="ts">
import { ref } from "vue";
import InputText from "primevue/inputtext";
import Message from "primevue/message";
import Button from "primevue/button";
import Card from "primevue/card";
import Password from "primevue/password";
import { useAuthStore } from "../stores/auth.store";
import { useRouter } from "vue-router";
import { getErrorMessage } from "../utils/getErrorMessage";

const authStore = useAuthStore();

const { login } = authStore;

const form = ref({
  email: "",
  password: "",
  isLoading: false,
  errorMessage: "",
});

const router = useRouter();

const handleLogin = async () => {
  form.value.isLoading = true;
  form.value.errorMessage = "";
  try {
    await login({
      email: form.value.email,
      password: form.value.password,
    });
    router.push({ name: "dashboard" });
  } catch (err) {
    form.value.errorMessage = getErrorMessage(err);
  } finally {
    form.value.isLoading = false;
  }
};
</script>

<template>
  <div
    class="flex min-h-screen items-center justify-center bg-zinc-50 p-4 dark:bg-zinc-950"
  >
    <Card class="w-full max-w-sm">
      <template #title>
        <h1
          class="text-xl text-center font-bold text-zinc-900 dark:text-zinc-100"
        >
          Login
        </h1>
      </template>
      <template #subtitle>
        <p class="text-sm text-center text-zinc-500 dark:text-zinc-400">
          Masuk dengan akun kamu untuk melanjutkan.
        </p>
      </template>

      <template #content>
        <form class="mt-2 flex flex-col gap-4" @submit.prevent="handleLogin">
          <Message v-if="form.errorMessage" severity="error" :closable="false">
            {{ form.errorMessage }}
          </Message>

          <div class="flex flex-col gap-1.5">
            <label
              for="email"
              class="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Email
            </label>
            <InputText
              id="email"
              v-model="form.email"
              type="email"
              required
              fluid
              placeholder="nama@email.com"
            />
          </div>

          <div class="flex flex-col gap-1.5">
            <label
              for="password"
              class="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Password
            </label>
            <Password
              input-id="password"
              v-model="form.password"
              :feedback="false"
              toggle-mask
              required
              fluid
              placeholder="Masukkan password"
            />
          </div>

          <Button
            type="submit"
            label="Masuk"
            :loading="form.isLoading"
            class="mt-2 w-full"
          />
        </form>
      </template>
    </Card>
  </div>
</template>
