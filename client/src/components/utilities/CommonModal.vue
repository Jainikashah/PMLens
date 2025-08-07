<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="close">
  <div :class="`modal-box ${ width60 ? 'w-60' : '' } ${height50 ? 'h-50' : ''}`">
    <!-- Header -->
    <div class="modal-header">
      <span class="modal-title">{{ modalTitle }}</span>
      <button class="close-button" @click="close">×</button>
    </div>

    <!-- Body -->
    <div class="modal-body">
        <slot></slot>
    </div>

    <!-- footer -->
    <div class="footer">
        <button class="primary-button" @click="onSave"> Save </button>
        <button class="secondary-button mr-2" @click="close"> Cancel </button>
    </div>
  </div>
</div>

</template>

<script setup>
defineProps({ isOpen: Boolean, modalTitle: String, width60: Boolean, height50: Boolean })
const emit = defineEmits(['close', 'onSave'])

const close = () => emit('close')
const onSave = () => emit('onSave')


</script>

<style scoped>
.footer{
    display: flex;
    gap: .5rem;
    width: 100%;
    justify-content: end;
}
.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.4);
    display: flex;
    align-items: flex-start;
    justify-content: center;
    z-index: 1000;
  }
  
  .modal-box {
    margin-top: 1rem;
    padding-bottom: 24px;
    background-color: white;
    border-radius: 8px;
    min-width: 500px;
    max-width: 90%;
    /* overflow: hidden; */
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  }
  
  .modal-header {
    background-color: #f0f0f0;
    padding: 1rem;
    position: relative;
    font-weight: 600;
    font-size: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .modal-title {
    color: #333;
  }
  
  .close-button {
    background: none;
    border: none;
    font-size: 1.25rem;
    cursor: pointer;
    color: #666;
  }
  
  .modal-body {
    padding: 1.5rem 2rem;
    color: #444;
    font-size: 0.95rem;
    line-height: 1.5;
  }
  </style>