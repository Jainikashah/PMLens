<template>
    <div class="h-100">
        <div class="mt-3" v-if="labelsList.length" v-for="label in labelsList" :key="label.id">
            <div class="header-label">
                <div class="title">
                    <p class="m-0 p-0">
                        <span :id="`editableContent${label.id}`" @keydown.enter="onLabelBlur($event)"
                            :class="[isContentEditable(label.id) ? 'editable-content' : 'pl-010']"
                            @blur="onLabelBlur($event)" :contenteditable="isContentEditable(label.id)">{{ label.title }}
                        </span>
                        <span class="ml-05 cursor-pointer" @click="onEditLabel(label)">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"
                                stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path d="M4 20h4l10.5-10.5a2.121 2.121 0 10-3-3L5 17v3z" />
                            </svg>
                        </span>
                    </p>
                    <div>

                        <span @click="addTaskModal(label)" class="header-plus">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="white" stroke="currentColor"
                                stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                                xmlns="http://www.w3.org/2000/svg">
                                <line x1="12" y1="5" x2="12" y2="19" />
                                <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                        </span>
                        <span @click="deleteLabel(label.id)" class="header-bin">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                                xmlns="http://www.w3.org/2000/svg">
                                <polyline points="3 6 5 6 21 6" />
                                <path d="M19 6l-1 14H6L5 6" />
                                <path d="M9 6V4h6v2" />
                            </svg>
                        </span>

                        <span class="cursor-pointer">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                                xmlns="http://www.w3.org/2000/svg">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </span>

                    </div>
                </div>
            </div>
            <Task :data="taskData[label.id]"></Task>
        </div>
        <div class="text-dark h-100 d-flex align-items-center justify-content-center" v-else>
            No data available! Go ahead and &nbsp;
            <a class="link cursor-pointer" @click="addLabel">Add label</a>
        </div>

        <CommonModal :modalTitle="'Delete Confirmation'" :isOpen="showDeleteModal" @onSave="onSave"
            @close="closeModals">
            <div class="d-flex">
                <p class="p-0 m-0">Are you sure you want to delete it?</p>
            </div>
        </CommonModal>
        <CommonModal :modalTitle="'Add Label'" :isOpen="showAddLabelModal" @close="closeModals" @onSave="onAddLabel">
            <div class="text-nowrap mb-05">
                <Dropdown :defaultId="defaultProjectId" @onItemSelection="onProjectSelection" :title="'Project Ref.'"
                    :customClass="'dropdown-button-white'" :optionsList="projectList" />
            </div>
            <div class="text-nowrap mb-05">
                <Dropdown :defaultId="defaultSprintId" @onItemSelection="onSprintSelection" :title="'Sprint Ref.'"
                    :customClass="'dropdown-button-white'" :optionsList="sprintList" />
            </div>
            <div class="d-flex">
                <p class="p-0 m-0 mr-1 text-nowrap"> Label Name: </p>
                <div class="w-100">
                    <input v-model="payload.labelName" class="line-input custom-cursor" type="text" />
                </div>
            </div>
        </CommonModal>

        <CommonModal :width60="true" :modalTitle="`Add Task in ${currentLabelValue.title}`" :isOpen="showTaskModal"
            @close="closeModals" @onSave="onAddTask">
            <div class="d-flex justify-content-between">
                <div class="mb-05 d-flex">
                    Project -&nbsp;
                    <Dropdown :defaultId="defaultProjectId" @onItemSelection="onProjectSelection"
                        :title="'Project Ref.'" :customClass="'dropdown-button-white'" :optionsList="projectList" />
                </div>
                <div class="mb-05 d-flex">
                    Sprint -&nbsp;
                    <Dropdown :defaultId="defaultSprintId" @onItemSelection="onSprintSelection" :title="'Sprint Ref.'"
                        :customClass="'dropdown-button-white'" :optionsList="sprintList" />
                </div>

                <div class="d-flex">
                    <p class="p-0 m-0 text-nowrap">Due Date - </p>
                    <div class="ml-05 text-nowrap">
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
                                    00
                                </text>
                            </svg>
                        </div>
                    </div>
                </div>
                <div class="d-flex">
                    <p class="p-0 m-0 text-nowrap">Priority Level - &nbsp;</p>
                    <Dropdown :defaultId="'low'" :title="'Select'" :customClass="'dropdown-button-white'" :optionsList="priorityList"
                        @onItemSelection="onPrioritySelection" />
                </div>

            </div>
            <hr class="separation-line">
            <div class="d-flex mt-2">
                <div class="w-100">
                    <textarea v-model="taskPayload.taskTitle" placeholder="Task Description" rows="10"
                        class="w-95 textarea-task" />
                </div>
            </div>
            <div class="d-flex">

            </div>
        </CommonModal>
    </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { emitter } from '@/main'
import axios from "axios";

import Dropdown from "@/components/utilities/Dropdown.vue";
import CommonModal from "@/components/utilities/CommonModal.vue";
import Task from "@/components/Task.vue";
const showDeleteModal = ref(false);

const showAddLabelModal = ref(false);
const sprintList = ref([])
const projectList = ref([]);
const defaultProjectId = ref(null);
const defaultSprintId = ref(null);
const deleteId = ref(null);
const showTaskModal = ref(false);
const editId = ref(null);
const hiddenInput = ref(null)
const currentLabelValue = ref('');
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

let payload = {
    sprintId: null,
    projectId: null,
    labelName: null
}
let taskPayload = {
    taskTitle: '',
    taskPriority: '',
    taskDueDate: ''
}
let labelsList = ref([])
const taskData = reactive({});

getLabels();
getTasks();
async function getTasks(){
    const resp = await axios.get('http://localhost:3001/view/task');
    resp.data.forEach(item => {
        if(taskData[item.labelId]){
            taskData[item.labelId].push(item)
        }else{
            taskData[item.labelId] = [];
            taskData[item.labelId].push(item);
        }
    })
    console.log(resp.data)
    console.log(taskData)
}

function onEditLabel(item) {
    editId.value = item
}
function openPicker() {
    hiddenInput.value.showPicker()
}
emitter.on('showAddLabel', () => {
    addLabel()
})

async function addTaskModal(value) {
    getProjects();
    getSprints();
    const resp = await axios.get('http://localhost:3001/get/defaultProject');
    const sprintResp = await axios.get('http://localhost:3001/get/defaultSprint');
    defaultProjectId.value = resp.data;
    defaultSprintId.value = sprintResp.data;
    
    showTaskModal.value = true;
    currentLabelValue.value = value;
    
}
async function onAddLabel() {
    try {
        await axios.post('http://localhost:3001/create/label', {
            projectId: payload.projectId,
            sprintId: payload.sprintId,
            title: payload.labelName
        });

        emitter.emit("showToaster", {
            msg: 'Label Added Successfully.',
            type: 'success'
        });
        showAddLabelModal.value = false
        getLabels();

    } catch (err) {
    }
}
async function getLabels() {
    try {
        const resp = await axios.get('http://localhost:3001/view/labels');
        labelsList.value = resp.data;
    } catch (err) {
        labelsList.value = []
    }
}
async function getSprints() {
    try {
        const resp = await axios.get('http://localhost:3001/view/sprints');
        sprintList.value = resp.data;
    } catch (err) {
        sprintList.value = []
    }
}

async function getProjects() {
    try {
        const resp = await axios.get('http://localhost:3001/view/projects');
        projectList.value = resp.data;
    } catch (err) {
        projectList.value = []
    }
}
function onSprintSelection(item) {
    payload.sprintId = item.id
}

function onProjectSelection(item) {
    payload.projectId = item.id
}
function closeModals() {
    showDeleteModal.value = false;
    showAddLabelModal.value = false;
    showTaskModal.value = false;
}
function onPrioritySelection(itm) {
    taskPayload.taskPriority = itm.id
}
async function onAddTask() {
    const resp2 = await axios.post('http://localhost:3001/create/task', {
        labelId: currentLabelValue.value.id,
        projectId: defaultProjectId.value,
        taskTitle: taskPayload.taskTitle,
        taskDescription: '',
        taskPriority: taskPayload.taskPriority,
        taskDueDate: taskPayload.taskDueDate
    });
}

async function addLabel() {
    getSprints();
    getProjects();
    payload = {
        sprintId: null,
        projectId: null,
        labelName: null
    }
    const resp = await axios.get('http://localhost:3001/get/defaultProject');
    const sprintResp = await axios.get('http://localhost:3001/get/defaultSprint');
    defaultSprintId.value = sprintResp.data;
    defaultProjectId.value = resp.data;
    payload.sprintId = defaultSprintId.value
    payload.projectId = defaultProjectId.value
    showAddLabelModal.value = true;
}

async function onLabelBlur(event) {
    event.preventDefault();
    const updatedText = event.target.innerText.trim();

    try {
        await axios.post('http://localhost:3001/update/label', {
            id: editId.value?.id,
            labelTitle: updatedText
        });

        emitter.emit("showToaster", {
            msg: 'Label Updated Successfully.',
            type: 'success'
        });
        showAddLabelModal.value = false
        getLabels();
        editId.value = false;

    } catch (err) {
    }
}
function isContentEditable(id) {
    if (id == editId.value?.id) {
        setTimeout(() => {
            const el = document.getElementById(`editableContent${id}`);
            el.focus();
            const range = document.createRange();
            range.selectNodeContents(el);
            range.collapse(false);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
        })
        return true
    } else {
        return false
    }
}
function deleteLabel(id) {
    deleteId.value = id;
    showDeleteModal.value = true;
}
async function onSave() {
    try {
        await axios.post('http://localhost:3001/delete/label', {
            id: deleteId.value
        });
        getLabels()
        showDeleteModal.value = false
        emitter.emit("showToaster", {
            msg: 'Label Deleted Successfully.',
            type: 'success'
        });
    } catch (err) {

    }
}
</script>

<style scoped>
.datepicker-wrapper {
    cursor: pointer;
    /* margin-left: .6rem; */
    display: inline-block;
    font-family: sans-serif;
    color: #0f2b41;
}

.datepicker-icon {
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

.textarea-task {
    font-family: system-ui, -apple-system, sans-serif !important;
    padding: 5px 10px;
}

.editable-content {
    outline: none;
    border: 1px solid white;
    padding: 0 10px;
}


.separation-line {
    border: 1px solid rgb(223, 228, 230);
}

/* header */
.header {
    text-align: center;
    position: relative;
}

.header-label {
    text-align: center;
    position: relative;
    margin-bottom: .8rem;
}

.header-plus {
    cursor: pointer;
    margin-right: 6px;
}

.header-bin {
    cursor: pointer;
    margin-right: 6px;
}

.title {
    display: flex;
    justify-content: space-between;
    font-size: 1rem;
    color: #fff;
    background-color: rgba(32, 87, 129, .8);
    padding: 8px;
    margin: 0;
}
</style>