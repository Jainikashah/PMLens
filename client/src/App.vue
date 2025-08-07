<template>
  <div class="bg-grey" @click="onBodyClick">
    <Toaster @onToasterClose="onToasterClose" v-if="showToaster" :toasterType="toasterType" :toasterMsg="toasterMsg" />
    <Menu />
    <Home />
  </div>
</template>
<script setup>
import { ref } from "vue"
import { emitter } from '@/main';
// components
import Menu from "@/components/menu/Menu.vue";
import Toaster from "@/components/utilities/Toaster.vue";

// views
import Home from "@/views/Home.vue"

const toasterType = ref(null);
const toasterMsg = ref(null);
const showToaster = ref(false);

emitter.on('showToaster', (data) => {
  toasterType.value = data.type;
  toasterMsg.value = data.msg;
  showToaster.value = true;
})
function onToasterClose(){
  toasterMsg.value = null;
  toasterType.value = null;
  showToaster.value = false
}

function onBodyClick(){
  emitter.emit("closeDdl", false, true)
}
</script>

<style scoped></style>