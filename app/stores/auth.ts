export const useAuthStore = defineStore('auth', () => {
    const state = reactive({
        isAuthenticated: false
	})
    const isAuthenticated = computed(() => state.isAuthenticated)
    const setAuthenticated = (status: boolean) => state.isAuthenticated = status
    return {
        state,
        isAuthenticated,
        setAuthenticated
    }
})