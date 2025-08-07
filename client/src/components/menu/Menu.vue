<template>
  <header class="header">
    <nav :class="['d-flex', isCollapsed ? 'w-100' : 'w-83']">

      <Project />
      <div class="nav-links">
        <a href="#">Overview</a>
        <Sprint />
        <Dropdown :title="'Sort By'" :optionsList="sortByList" />
        <Dropdown :title="'Filter By'" :optionsList="filterByList" />
        <button class="toggle-btn" @click="onToggleSlider" :class="{ collapsed: isCollapsed }">
          {{ isCollapsed ? '«' : '»' }}
        </button>
      </div>

    </nav>
    <Sidebar :isCollapsed="isCollapsed" />

  </header>
</template>

<script setup>
// library
import { ref, onMounted } from "vue";
import { emitter } from '@/main'

// component
import Dropdown from "@/components/utilities/Dropdown.vue";
import Project from "@/components/Project.vue"
import Sidebar from "@/components/menu/Sidebar.vue"
import Sprint from "@/components/Sprint.vue"
const isCollapsed = ref(true)

const sortByList = ref([
  {
    id: 'dueDate',
    label: 'Due Date',
    showSortIcons: true,
    ascTooltip: 'Expiring Soon',
    descTooltip: 'Expiring Late'
  },
  {
    id: 'priority',
    label: 'Priority',
    showSortIcons: true,
    ascTooltip: 'High Priority',
    descTooltip: 'Low Priority'
  },
  {
    id: 'estimation',
    label: 'Time Estimation',
    showSortIcons: true,
    ascTooltip: 'From lowest to highest',
    descTooltip: 'From highest to lowest'
  },
])

const filterByList = ref([
  {
    id: 'date',
    label: 'Date',
    showDatePicker: true
  },
  {
    id: 'priority',
    label: 'Priority',
    showCheckbox: true,
    checkboxLabels: [
      {
        id: 'low',
        label: 'Low'
      },
      {
        id: 'high',
        label: 'High'
      }
    ]
  },
  {
    id: 'status',
    label: 'Status',
    showCheckbox: true,
    checkboxLabels: [
      {
        id: 'completed',
        label: 'Completed'
      },
      {
        id: 'pending',
        label: 'Pending'
      }
    ]
  },
  {
    id: 'assignee',
    label: 'Assignee',
    showDropdown: true,
    dropdownList: [
      {
        id: 'user1',
        label: 'User 1'
      },
      {
        id: 'user2',
        label: 'User 2'
      }
    ]
  },
  {
    id: 'keyword',
    label: 'Keyword',
    showTextbox: true,
    textboxPlaceholder: 'Search Keyword'
  },
  {
    id: 'label',
    label: 'Label',
    showDropdown: true,
    dropdownList: [
      {
        id: 'label1',
        label: 'Label 1'
      },
      {
        id: 'label2',
        label: 'Label 2'
      }
    ]
  },
])

function onToggleSlider() {
  isCollapsed.value = !isCollapsed.value;
  emitter.emit('isCollapsed', isCollapsed.value)
}


</script>

<style scoped>
.header {
  display: flex;
  background-color: #e4e5e7;
  color: rgb(46, 44, 44);
  position: relative;
  padding-left: 1rem;
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: width 0.3s ease;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}

.nav-links a {
  color: rgb(46, 46, 46);
  text-decoration: none;
  /* font-weight: 500; */
}

.nav-links a:hover {
  color: rgb(46, 46, 46, .8);
}


/* Toggle button outside and attached */
.toggle-btn {
  top: 0px;
  right: 215px;
  padding: 0px 10px;
  background-color: #205781;
  color: white;
  height: 40px;
  border: none;
  cursor: pointer;
  border-radius: 4px 0 0 4px;
  transition: right 0.3s ease;
}

.toggle-btn.collapsed {
  right: 0;
}

/* sidebar */
.sidebar.collapsed {
  width: 0;
  padding: 0;
}

.sidebar {
  position: fixed;
  top: 0;
  right: 0;
  height: 100%;
  width: 15%;
  background-color: #205781;
  transition: width 0.3s ease, padding 0.3s ease;
  overflow-x: hidden;
  padding: 10px;
}

.menu h3 {
  margin-top: 0;
}

.menu ul {
  list-style: none;
  padding: 0;
}

.sidebar-ul li {
  margin: 10px;
}

.menu a {
  color: white;
  text-decoration: none;
}

.menu a:hover {
  color: #e0e0e0;
}
</style>