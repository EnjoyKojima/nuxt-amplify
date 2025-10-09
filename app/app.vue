<script setup lang="ts">
const { data }= await useFetch('/api/someEnv')
</script>

<template>
  <div>
    NUXT_SOME_ENV: {{ data }}
  </div>
</template>
