<script setup lang="ts">
import * as yup from 'yup';
import { yupResolver } from '@primevue/forms/resolvers/yup';
import { useToast } from 'primevue/usetoast';
const store = useAuthStore()
const toast = useToast();
const yupUserNameResolver = yupResolver(yup.string().required('Email is required.').email());
const yupPasswordResolver = yupResolver(yup.string().required('Password is required.'));
definePageMeta({
    middleware: ['guest'],
    scrollToTop: true,
})
useHead({
    title: 'Login'
})
const initialValues = reactive({
    email: '',
    password: ''
});
const loading = ref(false)
const onFormSubmit = async ({ valid }) => {
    if (!valid) return
    try {
        await $api('/api/auth', { method: 'POST', body: initialValues })
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 })
        store.setAuthenticated(true)
        return navigateTo('/products')
    } catch (err) {
        toast.add({ severity: 'error', summary: err, life: 3000 });
    }
}
</script>
<template>
    <div class="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <Card class="w-full max-w-lg mx-auto p-10 rounded-3xl shadow-xl">
            <template #title>
                <div class="sm:mx-auto sm:w-full sm:max-w-sm">
                    <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
                        alt="Your Company" class="mx-auto h-10 w-auto dark:hidden" />
                    <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                        alt="Your Company" class="mx-auto h-10 w-auto not-dark:hidden" />
                    <h2 class="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900 dark:text-white">Sign
                        in to
                        your
                        account</h2>
                </div>
            </template>
            <template #content>
                <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    <Form v-slot="$form" :initialValues @submit="onFormSubmit" class="space-y-6">
                        <div>
                            <label for="email"
                                class="block text-sm/6 font-medium text-gray-900 dark:text-gray-100">Email
                                address</label>
                            <div class="mt-2">
                                <FormField v-slot="$field" name="email" initialValue="" :resolver="yupUserNameResolver"
                                    class="flex flex-col gap-1">
                                    <InputText type="text" v-model="initialValues.email" placeholder="test@test.com"
                                        autocomplete="email" />
                                    <Message v-if="$field?.invalid" severity="error" size="small" variant="simple">{{
                                        $field.error?.message }}</Message>
                                </FormField>
                            </div>
                        </div>

                        <div>
                            <div class="flex items-center justify-between">
                                <label for="password"
                                    class="block text-sm/6 font-medium text-gray-900 dark:text-gray-100">Password</label>
                                <div class="text-sm">
                                    <a href="#"
                                        class="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300">Forgot
                                        password?</a>
                                </div>
                            </div>
                            <div class="mt-2">
                                <FormField v-slot="$field" name="password" initialValue=""
                                    :resolver="yupPasswordResolver" class="flex flex-col gap-1">
                                    <Password type="text" v-model="initialValues.password" placeholder="Password"
                                        :feedback="false" toggleMask fluid autocomplete="current-password" />
                                    <Message v-if="$field?.invalid" severity="error" size="small" variant="simple">{{
                                        $field.error?.message }}</Message>
                                </FormField>
                            </div>
                        </div>

                        <div>
                            <Button type="submit" severity="secondary" label="Sign in" :loading="loading"
                                class="w-full" />
                        </div>
                    </Form>

                    <p class="mt-10 text-center text-sm/6 text-gray-500 dark:text-gray-400">
                        Not a member?
                        <a href="#"
                            class="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300">Start
                            a 14 day free trial</a>
                    </p>
                </div>
            </template>
        </Card>
    </div>
</template>