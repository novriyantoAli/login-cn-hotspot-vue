export function createPersistedStatePlugin() {
  return ({ store }) => {
    const savedState = localStorage.getItem(store.$id)
    if (savedState) {
      store.$patch(JSON.parse(savedState))
    }

    store.$subscribe((_, state) => {
      localStorage.setItem(store.$id, JSON.stringify(state))
    })
  }
}
