export default defineNuxtRouteMiddleware(() => {
    const store = useAuthStore()
    const { isAuthenticated } = storeToRefs(store)
    if (isAuthenticated.value) {
        return navigateTo('/dashboard')
    } else {
        return true
    }
})
