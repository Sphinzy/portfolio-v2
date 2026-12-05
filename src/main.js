import "./assets/portfolio.css";

import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { initTheme } from "./composables/useTheme";
import { initLanguage } from "./composables/useLanguage";

initTheme();
initLanguage();

createApp(App).use(router).mount("#app");
