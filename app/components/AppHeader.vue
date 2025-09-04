<script setup lang="ts">
const store = useAuthStore()
const storeProduct = useProductStore()
const storeIndex = useIndexStore()
const menu = ref(false)
const items = ref([
    {
        label: 'Profile',
        icon: 'pi pi-user',
        items: [
            {
                label: 'Logout',
                icon: 'pi pi-sign-out',
                command: () => {
                    store.setAuthenticated(false)
                    storeProduct.cleanCart()
                    return navigateTo('/')
                }
            },
        ]
    },
])
const toggle = (event) => {
    menu.value.toggle(event);
};
</script>
<template>
    <header class=" w-full">
        <Menubar>
            <template #start>
                <nuxt-link to="/">
                    <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600" alt="logo"
                        class="h-8 w-auto">
                </nuxt-link>
                <div class=" block md:hidden">
                    <Button severity="secondary" variant="text" icon="pi pi-bars"
                        @click="storeIndex.state.visibleSideBarMenu = true" />
                </div>
            </template>
            <template #end>
                <div class="flex items-center gap-x-5">
                    <!-- <Menubar :model="items" /> -->
                    <Button type="button" @click="toggle" aria-haspopup="true" aria-controls="overlay_menu" rounded
                        severity="secondary" variant="text" label="Profile">
                        <Avatar
                            image="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                            shape="circle" />
                    </Button>
                    <Menu ref="menu" id="overlay_menu" :model="items" :popup="true" />

                </div>
            </template>
        </Menubar>
    </header>
</template>