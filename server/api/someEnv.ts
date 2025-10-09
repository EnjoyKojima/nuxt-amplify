export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig(event)
  return runtimeConfig.someEnv || 'NUXT_SOME_ENV is not set'
})
