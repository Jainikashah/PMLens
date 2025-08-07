import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useProjectsStore = defineStore('project', () => {
    const projectList = ref([]);
    const defaultProjectId = ref(null);
    const defaultProjectData = ref({});

    async function updateProjectlist(){
        // await
    }

    async function updateDefaultProject(){
        // await
    }

  return { projectList, defaultProjectId, defaultProjectData, updateDefaultProject, updateProjectlist }
})
