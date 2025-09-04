<template>
	<main>
		<app-header />
		<div class="flex md:min-h-[720px] bg-white relative">
			<aside class="hidden md:flex w-72 flex-col sticky top-0 h-full">
				<app-sidebar />
			</aside>
			<section class="w-full h-full grow-0">
				<slot />
			</section>
		</div>
	</main>
</template>