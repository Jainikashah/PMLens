<template>
    <div class="toast-wrapper">
        <transition name="toast" tag="div">

            <div :class="['toast', toasterType]">
                <div class="icon">
                    <span v-if="toasterType === 'success'">&#9989;</span>
                    <span v-if="toasterType === 'error'">&#10060;</span>
                    <span v-else-if="toasterType === 'warning'">⚠️</span>
                </div>

                <div class="content">
                    <strong class="title">{{ toasterType.charAt(0).toUpperCase() + toasterType.slice(1) }}</strong>
                    <p class="message  m-0">{{ toasterMsg }}</p>
                </div>

                <button class="close" @click="emit('onToasterClose')">×</button>
            </div>

        </transition>
    </div>
</template>

<script setup>
defineProps({ toasterType: String, toasterMsg: String })
const emit = defineEmits(['onToasterClose'])
setTimeout(() => {
    emit("onToasterClose")
}, 3000)


</script>

<style scoped>
.toast-wrapper {
    position: fixed;
    top: 2rem;
    right: 2rem;
    z-index: 9999;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.toast {
    display: flex;
    align-items: center;
    background: white;
    border: 1px solid;
    border-radius: 6px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    padding: 0.75rem 1rem;
    min-width: 320px;
    max-width: 360px;
    gap: 1rem;
}

.icon {
    font-size: 1.5rem;
}

.content {
    flex: 1;
}

.title {
    font-weight: bold;
    display: block;
    margin-bottom: 0.2rem;
    color: black;
    text-align: left;
}

.message {
    font-size: 0.9rem;
    color: #666;
    text-align: left;
}

.close {
    background: transparent;
    border: none;
    font-size: 1.2rem;
    cursor: pointer;
}

/* Colors for each type */
.toast.success {
    border-color: #4caf50;
}

.toast.info {
    border-color: #2196f3;
}

.toast.error {
    border-color: #f58181;
}

.toast.warning {
    border-color: #ff9800;
}

/* Animation */
.toast-enter-from,
.toast-leave-to {
    opacity: 0;
    transform: translateY(-20px);
}

.toast-enter-active,
.toast-leave-active {
    transition: all 0.3s ease;
}
</style>