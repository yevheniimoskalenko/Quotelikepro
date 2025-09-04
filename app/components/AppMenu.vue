<script setup>
const store = useIndexStore()
const { sideBar } = storeToRefs(store)
</script>

<template>
    <Menu :model="sideBar">
        <template #item="{ item, props }">
            <nuxt-link :to="item.link" v-slot="{ navigate }" @click="navigate"
                class="group flex gap-x-3 rounded-md hover:bg-gray-50 p-2 text-sm/6 font-semibold hover:text-indigo-600">
                <span :class="item.icon" />
                {{ item.title }}
            </nuxt-link>
        </template>
    </Menu>
</template>

<style lang="css" scoped>
@reference "tailwindcss";

.router-link-active {
    @apply !bg-gray-50 !text-indigo-600;
}
</style>