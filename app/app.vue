<script setup lang="ts">
const store = useIndexStore()

</script>
<template>
  <div>
    <Toast />
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <Drawer v-model:visible="store.state.visibleSideBarMenu" header="Menu" class="!w-full md:!w-80 lg:!w-[30rem]">
      <AppMenu />
    </Drawer>
  </div>
</template>
<style>
@reference "tailwindcss";

.page-enter-active,
.page-leave-active {
  transition: all 0.4s;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}

.router-link-active {
  @apply !bg-gray-50 !text-indigo-600;
}
</style>
