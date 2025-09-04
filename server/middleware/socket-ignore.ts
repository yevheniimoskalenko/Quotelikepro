export default defineEventHandler((event) => {
    if (event.req.url?.startsWith('/socket.io')) {
      event.res.statusCode = 204
      event.res.end()
    }
})