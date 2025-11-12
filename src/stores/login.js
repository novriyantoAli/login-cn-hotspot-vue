import { defineStore } from "pinia";

export const useLoginStore = defineStore("login", {
  state: () => ({
    mode: "up", // up = username/password, v = voucher, s = direct
    username: null,
    password: null,
  }),
  actions: {
    setMode(mode) {
      this.mode = mode;
    },
    setUsername(username) {
      this.username = username;
    },
    setPassword(password) {
      this.password = password;
    },
  },
});