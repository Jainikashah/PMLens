<template>
    <div class="sidebar">
      <div
        class="icon-btn"
        v-for="item in menuItems"
        :key="item.id"
        :title="item.id"
        @click="onIconClick(item)"
      > 
        <svg
          :viewBox="item.viewBox"
          xmlns="http://www.w3.org/2000/svg"
          class="icon"
        >
          <path :d="item.icon" fill="currentColor" />
        </svg>
      </div>
    </div>
  </template>
  
  <script setup>
import { emitter } from '@/main'

  const menuItems = [
    {
      id: 'AddLabel',
      icon: 'M12 6v6H6v2h6v6h2v-6h6v-2h-6V6h-2z',
      viewBox: '0 0 24 24',
    }, 
    {
      id: 'ShowPriorityOnes',
      icon: 'M14.4 6L14 4H5v17h2v-7h6l.4 2h6V6z',
      viewBox: '0 0 24 24',
    }, 
    {
      id: 'showCompleted', 
      icon: 'M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-2 14l-3.5-3.5 1.41-1.41L10 14.17l5.59-5.59L17 10l-7 7z',
      viewBox: '0 0 26 26',
    }, 
  ]
  
  function onIconClick({ id }) {
    if(id == 'AddLabel'){
      emitter.emit('showAddLabel');
    }
  }
  </script>
  
  <style scoped>
  .sidebar {
    margin-top: 10px;
    margin-bottom: 10px;
    width: 40px;
    background-color: #d6d7db; /* dark gray */
    height: min-content;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 1rem;
    height: 100vh;
    box-shadow: 2px 0 5px rgba(0, 0, 0, 0.2);
  }
  
  .icon-btn {
    width: 20px;
    height: 20px;
    margin-bottom: 1rem;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #526986;
    transition: background 0.2s, color 0.2s;
  }
  
  .icon-btn:hover {
    color: #394b61;
  }
  
  .icon {
    width: 24px;
    height: 24px;
  }
  </style>
  