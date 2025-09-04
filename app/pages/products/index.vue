<script setup lang="ts">
import type { productI } from '~/../shared/product.interface'
const store = useProductStore()
definePageMeta({
    layout: 'dashboard',
    middleware: ['auth'],
    scrollToTop: true,
})
useHead({
    title: 'Products'
})


const { data } = useAsyncData<productI[]>('product-list', () => $api('/api/products/'))
</script>
<template>
    <section class="mx-auto px-4 pt-16 pb-24 sm:px-6 lg:w-full lg:px-8">
        <h1 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Products</h1>
        <DataView :value="data">
            <template #list="slotProps">
                <div class="flex flex-col">
                    <div v-for="(item, index) in slotProps.items" :key="index">
                        <div class="flex flex-col sm:flex-row sm:items-center p-6 gap-4"
                            :class="{ 'border-t border-surface-200 dark:border-surface-700': index !== 0 }">
                            <div class="md:w-40 relative">
                                <img class="block xl:block mx-auto rounded w-full" :src="item.image"
                                    :alt="item.title" />
                            </div>
                            <div class="flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6">
                                <div class="flex flex-row md:flex-col justify-between items-start gap-2">
                                    <div>
                                        <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{
                                            item.category }}</span>
                                        <div class="text-lg font-medium mt-2">{{ item.title }}</div>
                                    </div>
                                    <div class="bg-surface-100 p-1 rounded-4xl">
                                        <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2 rounded-4xl"
                                            style="box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                            <span class="text-surface-900 font-medium text-sm">{{ item.rating.rate
                                            }}</span>
                                            <i class="pi pi-star-fill text-yellow-500"></i>
                                        </div>
                                    </div>
                                </div>
                                <div class="flex flex-col md:items-end gap-8">
                                    <span class="text-xl font-semibold">${{ item.price }}</span>
                                    <div class="flex flex-row-reverse md:flex-row gap-2">
                                        <Button @click="store.addToCart(item)" icon="pi pi-shopping-cart"
                                            label="Add to Quote"
                                            class="flex-auto md:flex-initial whitespace-nowrap"></Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </DataView>
    </section>
</template>