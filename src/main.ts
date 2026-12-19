import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import { VueQueryPlugin } from "@tanstack/vue-query";
import PrimeVue from "primevue/config";
import ConfirmationService from "primevue/confirmationservice";
import Aura from "@primeuix/themes/aura";
import router from "./router/index.ts";
import { createPinia } from "pinia";

createApp(App)
  .use(VueQueryPlugin)
  .use(createPinia())
  .use(router)
  .use(PrimeVue, {
    theme: {
      preset: Aura,
      options: {
        darkModeSelector: ".dark",
      },
    },
    license:
      "eyJpZCI6IjA2MzcwOWY4LTA5NTUtNGI4Mi1hNTc5LTM5YmRkYTg1M2I4OCIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTQ0MjY1NDIsImV4cCI6MTgyNTk2MjU0Mn0.2Iisc1ziGP_p5meobIE_ew1Qy2igFrndIa3YwFP-j5FAeVohWYxiScz7tEikxCurwtrdhbK6HgIfrUF2u7PrAA",
  })
  .use(ConfirmationService)
  .mount("#app");
