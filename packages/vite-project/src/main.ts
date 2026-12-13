import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import { getTimestamp, sum } from "@ls/apis";
import { formatTime } from "@ls/utils";
console.log("sum:", sum(1, 2));
console.log("timestamp:", getTimestamp());
console.log("formatted:", formatTime(Date.now()));

createApp(App).mount("#app");
