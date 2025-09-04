export default defineEventHandler(async (event) => {
    const res = await fetch('https://fakestoreapi.com/products/')
    return res.json()
})