<template>
    
    <div :class="'notebook-container'">
        <NotebookIndex />
        <div :class="['notebook-page pt-0', isCollapsed ? 'with-100' : 'w-80']">
            <Label></Label>
        </div>
    </div>
</template>



<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { emitter } from '@/main' 
import Label from "@/components/Label.vue";
import NotebookIndex from "@/components/menu/NotebookIndex.vue"
const isCollapsed = ref(true);
 
onMounted(() => {
    emitter.on('isCollapsed', (data) => {
        isCollapsed.value = data
    })
})

onBeforeUnmount(() => {
    emitter.off('isCollapsed')
})

</script>


<style scoped>
/* notebook */
.notebook-container {
    display: flex;
    padding: 1rem;
    padding-top: 2rem;
    background-color: #e4e5e7;
    min-height: 100vh;
    transition: width 0.3s ease, padding 0.3s ease;

}

.notebook-page {
    /* flex: 1; */
    background-color: white;
    padding: 2rem;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
    border: 10px solid #e4e5e7;
    border-left: 0;
    transition: width 0.2s ease-out;
    position: relative;
}
</style>