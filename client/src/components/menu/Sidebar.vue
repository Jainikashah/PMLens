<template>
  <div class="sidebar" :class="{ collapsed: isCollapsed }">
    <div v-if="!isCollapsed" class="menu">
      <ul class="sidebar-ul">
        <li><a href="#">Notes</a></li>
        <li><a href="#">WhiteBoard</a></li>
        <li><a href="#">Your Schedule</a></li>
        <li><a href="#">Worklogs</a></li>
        <li><a href="#">History</a></li>
        <li><a href="#">Shortcuts</a></li>
        <li><a href="#">Logout</a></li>
      </ul>
    </div>
  </div>
</template>

<script setup>
defineProps({ isCollapsed: Boolean })


</script>
<style scoped>
a{
  color: white;
  text-decoration: none;
}
li{
  margin-bottom: .5rem;
}
ul{
  padding:0
}
</style>