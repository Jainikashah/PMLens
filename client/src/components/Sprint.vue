<template>
  <div>
    <Dropdown :key="updateDropdown" :title="'Sprints'" :defaultId="currentSprintId" :showAddIcon="true"
      :showIcons="true" :optionsList="sprintList" @onSubMenuSelection="onSprintSubMenuSelection"
      @onItemSelection="onSprintSelection" @create="onAddSprint" />

    <CommonModal :modalTitle="showSprintModal ? 'Add Sprint' : 'Edit Sprint'"
      :isOpen="showSprintModal || showEditSprintModal" @close="closeModals"
      @onSave="onSaveSprint(showSprintModal ? 'add' : 'edit')">

      <div class="text-nowrap mb-05">
        <Dropdown @onItemSelection="onProjectSelection" :title="'Project Ref.'"
          :customClass="'dropdown-button-white'" :optionsList="projectList" />
      </div>
      <div class="d-flex">
        <p class="p-0 m-0 mr-1 text-nowrap"> Sprint Name: </p>
        <div class="w-100">
          <input v-model="payload.sprintName" class="line-input custom-cursor" type="text" />
        </div>
      </div>
      
      <div class="d-flex flex-end">
          <p class="m-0 p-0 mt-02 fs-08 text-nowrap">Set as Default: </p>
          <input type="checkbox" class="mt-05 wh-12" v-model="payload.isDefault" />
        </div>
    </CommonModal>

    <CommonModal :modalTitle="'Delete Sprint'" :isOpen="showDeleteSprintModal" @close="closeModals"
      @onSave="onSaveSprint('delete')">
      <div class="d-flex">
        <p class="p-0 m-0">Are you sure you want to delete it?</p>
      </div>
    </CommonModal>

  </div>
</template>

<script setup>
// lib
import { reactive, ref, onMounted } from "vue";
import axios from "axios";
import { emitter } from "@/main";

// components
import CommonModal from "@/components/utilities/CommonModal.vue";
import Dropdown from "@/components/utilities/Dropdown.vue";

const showSprintModal = ref(false);
const showEditSprintModal = ref(false)
const showDeleteSprintModal = ref(false)
const sprintList = ref([])
const currentId = ref(null);
const updateDropdown = ref(false);
const projectList = ref([])
const currentSprintId = ref(null);
const defaultSprintData = ref(null)
const payload = reactive({
  projectId: '',
  sprintName: '',
  isDefault: false
})

getSprints();
getProjects();

onMounted(async () => {
  const sprintData = await axios.get('http://localhost:3001/get/defaultSprint');
  currentSprintId.value = sprintData.data;
  defaultSprintData.value = sprintData.data;
  updateDropdown.value = !updateDropdown.value
})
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

async function onSaveSprint(id) {
  switch (id) {
    case 'delete':
      await axios.post('http://localhost:3001/delete/sprint', {
        id: currentId.value
      });
      emitter.emit("showToaster", {
        msg: 'Sprint Deleted Successfully.',
        type: 'success'
      });
      break;
    case 'edit':
      await axios.post('http://localhost:3001/update/sprint', {
        id: currentId.value,
        ...payload
      })
      emitter.emit("showToaster", {
        msg: 'Sprint Updated Successfully.',
        type: 'success'
      });
      break;
    case 'add':
      await axios.post('http://localhost:3001/create/sprint', payload);
      emitter.emit("showToaster", {
        msg: 'Sprint Added Successfully.',
        type: 'success'
      });
      break;
  }
  await getSprints();
  closeModals();
  const sprintData = await axios.get('http://localhost:3001/get/defaultSprint');
  currentSprintId.value = sprintData.data;
  defaultSprintData.value = sprintData.data;
  updateDropdown.value = !updateDropdown.value
}


function onAddSprint() {
  showSprintModal.value = true;
}

function closeModals() {
  showSprintModal.value = false;
  showDeleteSprintModal.value = false;
  showEditSprintModal.value = false;
  payload.sprintName = '';
    payload.isDefault = false;
  currentId.value = null;
}

function onSprintSelection(item) {
  currentSprintId.value = item.id
}

function onProjectSelection(item) {
  payload.projectId = item.id
}

function onSprintSubMenuSelection(id, item) {
  switch (id) {
    case "edit":
      showEditSprintModal.value = true;
      currentId.value = item.id;
      payload.sprintName = item.label;
      payload.isDefault = item.id == defaultSprintData.value ? true : false;
      break;
    case "delete":
      showDeleteSprintModal.value = true;
      currentId.value = item.id
      break;
  }
}

</script>