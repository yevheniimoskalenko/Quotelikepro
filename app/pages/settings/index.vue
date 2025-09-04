<script setup lang="ts">
definePageMeta({
    layout: 'dashboard',
    middleware: ['auth'],
    scrollToTop: true,
})
useHead({
    title: 'Settings'
})
</script>
<template>
    <section class="mx-auto px-4 pt-16 pb-24 sm:px-6 lg:w-full lg:px-8">
        <h1 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Settings</h1>
    </section>
</template>