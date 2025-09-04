import { ofetch } from 'ofetch'
export default defineNuxtPlugin((nuxtApp) => {
	const {
		public: { BaseURL },
	} = useRuntimeConfig()

	const $api = ofetch.create({
		baseURL: BaseURL,
		credentials: 'include',

		async onRequest({ options }) {

		},

		async onResponseError({ request, options, response}) {
			// Інші помилки — кидаємо далі уніфіковано
			throw createError({
				statusCode: response.status,
				statusMessage: response._data?.message || 'Unknown error',
			})
		},
	})
	globalThis.$api = $api
})
