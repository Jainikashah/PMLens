<template>
  <div class="project-header">
    <Dropdown 
      :key="updateDropdown"
      :title="'Select Project'" 
      :defaultId="currentProjectId" 
      :showAddIcon="true" 
      :optionsList="projectList" 
      :showIcons="true" 
      @create="onAddProject"
      @onItemSelection="onProjectSelection"
      @onSubMenuSelection="onProjectSubMenuSelection" />
  </div>

  <CommonModal :modalTitle="showProjectModal ? 'Add Project' : 'Edit Project'"
    :isOpen="showProjectModal || showEditProjectModal" @close="closeModals"
    @onSave="onSave(showProjectModal ? 'add' : 'edit')">

    <div class="d-flex">
      <p class="p-0 m-0 mr-1 text-nowrap"> Project Name: </p>
      <div class="w-100">
        <input v-model="payload.projectName" class="line-input custom-cursor" type="text" />
      </div>
    </div>
    <div class="d-flex flex-end">
      <p class="m-0 p-0 mt-02 fs-08">Set as Default: </p>
      <input type="checkbox" class="mt-05 wh-12" v-model="payload.isDefault" />
    </div>
  </CommonModal>

  <CommonModal :modalTitle="'Delete Project'" :isOpen="showDeleteProjectModal" @close="closeModals"
    @onSave="onSave('delete')">
    <div class="d-flex">
      <p class="p-0 m-0">Are you sure you want to delete it?</p>
    </div>
  </CommonModal>
</template>

<script setup>
// lib
import { reactive, ref, onMounted } from "vue";
import axios from "axios";
import { emitter } from "@/main";

// components
import CommonModal from "@/components/utilities/CommonModal.vue";
import Dropdown from "@/components/utilities/Dropdown.vue";
const showProjectModal = ref(false);
const showDeleteProjectModal = ref(false)
const showEditProjectModal = ref(false)
const currentId = ref(null);
const projectList = ref([]);
const currentProjectId = ref(null);
const defaultProjectData = ref(null);
const updateDropdown = ref(false);
const payload = reactive({
  projectName: '',
  isDefault: false
})
getProjects();


onMounted(async () => {
  const defaultProjectId = await axios.get('http://localhost:3001/get/defaultProject');
  currentProjectId.value = defaultProjectId.data;
  defaultProjectData.value = defaultProjectId.data;
  updateDropdown.value = !updateDropdown.value
})

async function getProjects() {
  try {
    const resp = await axios.get('http://localhost:3001/view/projects');
    projectList.value = resp.data;
  } catch (err) {
    projectList.value = []
  }
}


async function onSave(id) {
  switch (id) {
    case 'delete':
      await axios.post('http://localhost:3001/delete/project', {
        id: currentId.value
      });
      emitter.emit("showToaster", {
        msg: 'Project Deleted Successfully.',
        type: 'success'
      });
      break;
    case 'edit':
      await axios.post('http://localhost:3001/update/project', {
        id: currentId.value,
        projectName: payload.projectName,
        isDefault: payload.isDefault
      })
      emitter.emit("showToaster", {
        msg: 'Project Updated Successfully.',
        type: 'success'
      });
      break;
    case 'add':
      await axios.post('http://localhost:3001/create/project', {
        projectName: payload.projectName,
        isDefault: payload.isDefault,
      });
      emitter.emit("showToaster", {
        msg: 'Project Added Successfully.',
        type: 'success'
      });
      break;
  }
  await getProjects();
  closeModals();
  const defaultProjectId = await axios.get('http://localhost:3001/get/defaultProject');
  currentProjectId.value = defaultProjectId.data;
  defaultProjectData.value = defaultProjectId.data;
  updateDropdown.value = !updateDropdown.value
}

function closeModals() {
  showProjectModal.value = false;
  showDeleteProjectModal.value = false;
  showEditProjectModal.value = false;
  payload.projectName = '';
    payload.isDefault = false
  currentId.value = null;
}

function onProjectSubMenuSelection(id, item) {
  switch (id) {
    case "edit":
      showEditProjectModal.value = true;
      currentId.value = item.id;
      payload.projectName = item.label;
      payload.isDefault = item.id == defaultProjectData.value ? true : false;
      break;
    case "delete":
      showDeleteProjectModal.value = true;
      currentId.value = item.id;
      break;
  }
}
function onProjectSelection(item) {
  currentProjectId.value = item.id
}
async function onAddProject() {
  showProjectModal.value = true
}
</script>