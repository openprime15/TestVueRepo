import { createApp } from "vue";
import App from "./App.vue";
import store from "./store";
import router from "./router";
import vuetify from "./plugins/vuetify";
import { initializeApp } from "firebase/app";

initializeApp({
  apiKey: process.env.VUE_APP_FIREBASE_KEY,
  authDomain: "t4ir-blockchain-testprime.firebaseapp.com",
  databaseURL: "https://t4ir-blockchain-testprime.firebaseio.com",
  projectId: "t4ir-blockchain-testprime",
  storageBucket: process.env.VUE_APP_FIREBASE_STORAGE,
  messagingSenderId: "350660345449",
  appId: "1:350660345449:web:e3bd9365e440cdc1306cf8",
  measurementId: "G-2M1FGCNFFQ",
});

createApp(App).use(store).use(router).use(vuetify).mount("#app");
