<script setup lang="ts">
// defineComponent({
// 	name: 'ErrorHome',
// })

useHead({
	title: 404,
})

useServerSeoMeta({
	title: 404,
	ogTitle: 404,
	description: 404,
	ogDescription: 404,
	// ogImage: 'https://example.com/image.png',
	// twitterCard: 'summary_large_image',
	robots: 'noindex, nofollow',
})
</script>
<template>
	<main class="flex flex-col w-full min-h-screen">
		<section class="flex-grow flex items-center justify-center">
			<div class="text-center">
				<h1>404</h1>
				<p class="my-6 text-pretty text-lg font-medium text-gray-500 sm:text-xl/8">
					Sorry, we couldn’t find the page you’re looking for.
				</p>
				<nuxt-link to="/" class="duration-300">
					<span class="text-red-40 font-semibold">
						back to home
					</span>
				</nuxt-link>
			</div>
		</section>
    </main>
</template>