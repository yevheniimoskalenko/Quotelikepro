export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const username = 'admin@demo.com'
    const password = 'demo123'
    if (body.email === username && body.password === password) {
        return {
            message: 'Ok'
        }
    } else {
        throw createError({
            statusCode: 403,
            statusMessage: 'Access Denied: Invalid email or password'
          })
    }
})