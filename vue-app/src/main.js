// Startpunkt för Vue-appen.
// Appen skapas från App.vue och monteras i <div id="app"> i index.html.
import { createApp } from "vue";
import App from "./App.vue";
import "./style.css";

createApp(App).mount("#app");
