<script setup lang="ts">
import { useToast } from 'primevue/usetoast';
import type { productI } from '~/../shared/product.interface'
const store = useProductStore()
const toast = useToast();
const { getSubTotalPrice,
    getOrderTotalPrice,
    getTaxEstimateTotalPrice,
    getShippingEstimateTotalPrice, } = storeToRefs(store)
const loading = ref(false)
const initialValues = reactive({
});
const onFormSubmit = async () => {
    try {
        await $api('')
        // toast.add({ severity: 'error', summary: err, life: 3000 });
    } catch (err) {
        toast.add({ severity: 'error', summary: err, life: 3000 });
    }
}
</script>
<template>
    <section aria-labelledby="summary-heading"
        class="mt-16 rounded-lg bg-gray-50 px-4 py-6 sm:p-6 lg:col-span-5 lg:mt-0 lg:p-8">
        <h2 id="summary-heading" class="text-lg font-medium text-gray-900">Order summary</h2>
        <Form v-slot="$form" :initialValues @submit="onFormSubmit">
            <dl class="mt-6 space-y-4">
                <div class="flex items-center justify-between">
                    <dt class="text-sm text-gray-600">Subtotal</dt>
                    <dd class="text-sm font-medium text-gray-900">${{ getSubTotalPrice }}</dd>
                </div>
                <div class="flex items-center justify-between border-t border-gray-200 pt-4">
                    <dt class="flex items-center text-sm text-gray-600">
                        <span>Shipping estimate</span>
                        <a href="#" class="ml-2 shrink-0 text-gray-400 hover:text-gray-500">
                            <span class="sr-only">Learn more about how shipping is calculated</span>
                            <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true"
                                class="size-5">
                                <path
                                    d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM8.94 6.94a.75.75 0 1 1-1.061-1.061 3 3 0 1 1 2.871 5.026v.345a.75.75 0 0 1-1.5 0v-.5c0-.72.57-1.172 1.081-1.287A1.5 1.5 0 1 0 8.94 6.94ZM10 15a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
                                    clip-rule="evenodd" fill-rule="evenodd" />
                            </svg>
                        </a>
                    </dt>
                    <dd class="text-sm font-medium text-gray-900">$ {{ getShippingEstimateTotalPrice }}</dd>
                </div>
                <div class="flex items-center justify-between border-t border-gray-200 pt-4">
                    <dt class="flex text-sm text-gray-600">
                        <span>Tax estimate</span>
                        <a href="#" class="ml-2 shrink-0 text-gray-400 hover:text-gray-500">
                            <span class="sr-only">Learn more about how tax is calculated</span>
                            <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true"
                                class="size-5">
                                <path
                                    d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM8.94 6.94a.75.75 0 1 1-1.061-1.061 3 3 0 1 1 2.871 5.026v.345a.75.75 0 0 1-1.5 0v-.5c0-.72.57-1.172 1.081-1.287A1.5 1.5 0 1 0 8.94 6.94ZM10 15a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
                                    clip-rule="evenodd" fill-rule="evenodd" />
                            </svg>
                        </a>
                    </dt>
                    <dd class="text-sm font-medium text-gray-900">$ {{ getTaxEstimateTotalPrice }}</dd>
                </div>
                <div class="flex items-center justify-between border-t border-gray-200 pt-4">
                    <dt class="text-base font-medium text-gray-900">Order total</dt>
                    <dd class="text-base font-medium text-gray-900">$ {{ getOrderTotalPrice }}</dd>
                </div>
            </dl>

            <div class="mt-6">
                <Button type="submit" severity="info" label="Checkout" :loading="loading" class="w-full" />
            </div>
        </Form>
    </section>
</template>