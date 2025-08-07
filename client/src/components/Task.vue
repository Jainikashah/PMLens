<template>
    <div>
        <ul class="todo-list">
            <li v-for="(item, index) in todoItems" :key="index">
                
                <div class="icon-btn" v-if="item.taskPriority == 'high'">
                    <svg :viewBox="'0 0 24 24'" xmlns="http://www.w3.org/2000/svg" class="icon">
                        <path :d="'M14.4 6L14 4H5v17h2v-7h6l.4 2h6V6z'" fill="currentColor" />
                    </svg>
                </div>

                <input class="custom-checkbox" type="checkbox" v-model="item.status" />
                <input :value="item.taskTitle" class="line-input custom-cursor" placeholder="what's next?" type="text" />

                <div class="d-flex actions-menu">
                    <input :ref="'hiddenInput'" type="date"
                        style="width: 0; height: 0; opacity: 0; pointer-events: none;" />

                    <div class="datepicker-wrapper" @click="openPicker">
                        <svg shape-rendering="geometricPrecision" text-rendering="geometricPrecision"
                            class="datepicker-icon" viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg">
                            <rect x="1" y="1" width="28" height="28" rx="1" stroke="currentColor" stroke-width="2"
                                fill="none" />
                            <line x1="1" y1="7" x2="29" y2="7" stroke="currentColor" stroke-width="1.5" />

                            <text x="15" y="23.8" text-anchor="middle" fill="currentColor" font-size="15"
                                font-weight="bolder" font-family="sans-serif">
                                11
                            </text>
                        </svg>
                    </div>
                    <div>
                        <Dropdown :optionsList="actionsList" :isCustomClass="true" @onItemSelection="onItemSelection">
                            <slot>
                                <svg class="hamburger-icon" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                                    <rect x="1" y="1" width="30" height="30" rx="1" stroke="currentColor"
                                        stroke-width="2" fill="none" />
                                    <rect x="7" y="10" width="18" height="2" rx="1" fill="currentColor" />
                                    <rect x="7" y="15" width="18" height="2" rx="1" fill="currentColor" />
                                    <rect x="7" y="20" width="18" height="2" rx="1" fill="currentColor" />
                                </svg>
                            </slot>
                        </Dropdown>
                    </div>
                </div>
            </li>
        </ul>

        <CommonModal :modalTitle="'Delete Confirmation'" :isOpen="showDeleteModal" @onSave="onSave"
            @close="closeModals">
            <div class="d-flex">
                <p class="p-0 m-0">Are you sure you want to delete it?</p>
            </div>
        </CommonModal>
        <CommonModal :modalTitle="'Set Priority'" :isOpen="showPriorityModal" @close="closeModals">
            <div class="d-flex">
                <p class="p-0 m-0">Priority Level - </p>
                <div class="ml-05 text-nowrap">
                    <Dropdown :title="'Select'" :customClass="'dropdown-button-white'" :optionsList="priorityList" />
                </div>
            </div>
        </CommonModal>
    </div>
</template>

<script setup>
import { ref, onMounted, reactive, onBeforeUnmount } from "vue";
import { emitter } from '@/main'
import axios from "axios";

import Dropdown from "@/components/utilities/Dropdown.vue";
import CommonModal from "@/components/utilities/CommonModal.vue";
const showDeleteModal = ref(false);
const showPriorityModal = ref(false);
const deleteId = ref(null);
// const todoItems = [{ id: '1', done: false }]
const hiddenInput = ref(null)

const props = defineProps({ data: Array })

const todoItems = props.data;
console.log(todoItems)
const priorityList = ref([
    {
        id: 'high',
        label: 'High'
    },
    {
        id: 'medium',
        label: 'Medium'
    },
    {
        id: 'low',
        label: 'Low'
    }
]);

const actionsList = [
    {
        id: "setPriority",
        label: "Set Priority"
    },
    {
        id: "delete",
        label: "Delete",
    }
]
function openPicker() {
    hiddenInput.value[0].showPicker()
}
function onItemSelection({ id }) {
    switch (id) {
        case 'delete':
            deleteId.value = id;
            showDeleteModal.value = true;
            break;
        case 'setPriority':
            showPriorityModal.value = true
            break;
    }
}
async function onSave() {
    try {
        await axios.post('http://localhost:3001/delete/task', {
            id: deleteId.value
        });
        emitter.emit("showToaster", {
            msg: 'Task Deleted Successfully.',
            type: 'success'
        });
    } catch (err) {

    }
}
function closeModals() {
    showPriorityModal.value = false;
    showDeleteModal.value = false;
}

</script>

<style scoped>
.icon-btn {
    width: 20px;
    height: 20px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #eb5353;
    transition: background 0.2s, color 0.2s;
}

.icon {
    width: 24px;
    height: 24px;
}

.actions-menu {
    gap: 9px;
}

.hamburger-icon {
    /* margin-left: 9px; */
    color: #0f2b41;
    width: 22px;
    margin-top: 3px;
}

.datepicker-wrapper {
    cursor: pointer;
    /* margin-left: .6rem; */
    display: inline-block;
    font-family: sans-serif;
    color: #0f2b41;
}

.datepicker-icon {
    margin-top: 4px;
    color: #0f2b41;
    width: 22px;
}

.native-datepicker {
    padding: 0.4em;
    font-size: 1em;
    border: 1px solid #aaa;
    border-radius: 4px;
}

.cross-icon {
    font-size: 28px;
}

/* todolist */
.todo-list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.todo-list li {
    display: flex;
    align-items: center;
    /* margin: 0.5rem 0; */
}

.todo-list input[type="checkbox"] {
    margin-right: 1rem;
}
</style>