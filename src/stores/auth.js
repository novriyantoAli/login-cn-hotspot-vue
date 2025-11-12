import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null,
    user: null,
    cid: null,
    wid: null,
    unm: null,
  }),
  actions: {
    login(token, unm, wid, cid) {
      this.token = token
      this.unm = unm
      this.wid = wid
      this.cid = cid
    },
    logout() {
      this.token = null;
      this.unm = null;
      this.wid = null;
      this.cid = null;
    },
  },
})
