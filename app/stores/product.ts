import type { productI } from '~/../shared/product.interface'
import { useToast } from 'primevue/usetoast';
export const useProductStore = defineStore('product', () => {
    const toast = useToast();
    const state = reactive({
        products: [] as productI[]
	})
    const addToCart = (product: productI) => {
        state.products.push({...product, uniqId: product.id + Date.now()})
        toast.add({ severity: 'success', summary: 'Product was added', life: 3000 })
    } 
    const removeToCart = (productId: number) => {
        state.products = state.products.filter(i => i.uniqId !== productId)
        toast.add({ severity: 'success', summary: 'Product was removed', life: 3000 })
    }
    const getMyProducts = computed(() => state.products)
    const getSubTotalPrice = computed(()=> +(state.products.reduce((total, item) => {
		return (total = item.price + total)
    }, 0)).toFixed(2))
    const getShippingEstimateTotalPrice = computed(()=> +(getSubTotalPrice.value * 0.05).toFixed(2))
    const getTaxEstimateTotalPrice = computed(()=> +(getSubTotalPrice.value * 0.06).toFixed(2))
    const getOrderTotalPrice = computed(() => +(+getSubTotalPrice.value + +getShippingEstimateTotalPrice.value + +getTaxEstimateTotalPrice.value).toFixed(2))
    const cleanCart = () => state.products = []
    return {
        state,
        getMyProducts,
        getSubTotalPrice,
        getOrderTotalPrice,
        getTaxEstimateTotalPrice,
        getShippingEstimateTotalPrice,
        addToCart,
        removeToCart,
        cleanCart
    }
})

