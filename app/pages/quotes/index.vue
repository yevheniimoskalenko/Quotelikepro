<script setup lang="ts">
import type { productI } from '~/../shared/product.interface'
const store = useProductStore()
const { getMyProducts } = storeToRefs(store)
definePageMeta({
    layout: 'dashboard',
    middleware: ['auth'],
    scrollToTop: true,
})
useHead({
    title: 'Quotes'
})

</script>
<template>
    <div class="mx-auto px-4 pt-16 pb-24 sm:px-6 lg:w-full lg:px-8">
        <h1 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Shopping Cart</h1>
        <form class="mt-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12 xl:gap-x-16">
            <section aria-labelledby="cart-heading" class="lg:col-span-7">
                <h2 id="cart-heading" class="sr-only">Items in your shopping cart</h2>
                <template v-if="getMyProducts.length">
                    <DataView :value="getMyProducts">
                        <template #list="slotProps">
                            <ul role="list" class="divide-y divide-gray-200 border-t border-b border-gray-200">
                                <li v-for="(item, index) in slotProps.items" :key="index"
                                    class="flex flex-col md:flex-row py-6 sm:py-10">
                                    <div class="shrink-0">
                                        <img :src="item.image" :alt="item.title"
                                            class="size-24 rounded-md object-cover sm:size-48" />
                                    </div>

                                    <div class="ml-4 flex flex-1 flex-col justify-between sm:ml-6">
                                        <div class="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                                            <div>
                                                <div class="flex justify-between">
                                                    <h3 class="text-sm">
                                                        <a href="#"
                                                            class="font-medium text-gray-700 hover:text-gray-800">{{
                                                                item.title }}</a>
                                                    </h3>
                                                </div>
                                                <div class="mt-1 flex text-sm">
                                                    <p class="text-gray-500">{{ item.category }}</p>
                                                </div>
                                                <p class="mt-1 text-sm font-medium text-gray-900">${{ item.price }}</p>
                                            </div>

                                            <div class="mt-4 sm:mt-0 sm:pr-9">
                                                <div class="absolute top-0 right-0">
                                                    <Button @click="store.removeToCart(item.uniqId)" type="button"
                                                        severity="secondary" rounded icon="pi pi-trash"
                                                        class="-m-2 inline-flex p-2 text-gray-400 hover:text-gray-500">
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </template>
                    </DataView>
                </template>
                <template v-else>
                    <div>
                        <h2>Shopping Cart is empty</h2>
                    </div>
                </template>
            </section>

            <!-- Order summary -->
            <PagesQuotesOrderSummary v-if="getMyProducts.length" />
        </form>
    </div>
</template>