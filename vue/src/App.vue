<script setup lang="ts">
import {onMounted, ref} from "vue";
import {ofetch} from "ofetch";

let error = ref();
let data = ref();

onMounted(async () => {
  try {
    data.value = await ofetch(`http://localhost:3000/hello`, {
      onRequest(context) {
        console.log('onRequest');
      },
      onRequestError(context) {
        console.log(context.error);
        console.log('onRequestError');
      },
      onResponse(context) {
        // This never gets called <------
        console.log('onResponse: ' + context.response.status);
      },
      onResponseError(context) {
        // This never gets called <------
        console.log('onResponseError: ' + context.response.status);
      },
    })
  } catch (e) {
    error.value = e;
  }
})
</script>

<template>
  This should be 401: <br />

  <pre v-if="data">{{ data }}</pre>
  <pre v-if="error">{{ error }}</pre>
</template>