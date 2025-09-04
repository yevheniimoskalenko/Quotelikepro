export const useIndexStore = defineStore('index', () => {
    const state = reactive({
        sideBar: [{
            title: 'Dashboard',
            link: '/dashboard',
            icon: 'pi pi-chart-bar'
        },
        {
            title: 'Quotes',
            link: '/quotes',
            icon: 'pi pi-cart-minus'
        },
        {
            title: 'Products',
            link: '/products',
            icon: 'pi pi-cart-minus'
        },
        {
            title: 'Settings',
            link: '/settings',
            icon: 'pi pi-cog'
            }],
        visibleSideBarMenu: false
    })
    
    const sideBar = computed(()=> state.sideBar)

    return {
        state,
        sideBar
    }
})