<template>
    <div class="dropdown">
        <button :class="[isCustomClass ? 'dropdown-button-white' : 'dropdown-button', customClass]"
            @click.stop="toggleDropdown(!isOpen)">
            <slot>
                {{ selected || title }}

                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
                    stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    :class="{ rotated: isOpen }" class="arrow-icon">
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </slot>
        </button>

        <ul v-show="isOpen" :class="[isCustomClass ? 'dropdown-menu-light' : 'dropdown-menu']">
            <li class="dropdown-item text-nowrap disabled pt-0 fs-08 text-danger" v-if="!optionsList.length">
                No options found..
            </li>
            <li v-for="option in optionsList" :key="option" @click="selectOption(option)"
                :class="[showIcons ? 'd-flex dropdown-icon-menu' : 'dropdown-item']">
                <p>{{ option.label }}</p>
                <div class="dropdown-icons mt-02" v-if="showIcons" @click.stop="onMoreOptions(option)">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#000" stroke="#ccc"
                        stroke-width="1" viewBox="0 0 24 24">
                        <path d="M9 6l6 6-6 6" />
                    </svg>
                </div>
                <div v-if="showSubMenu && hoverredId === option.id" class="dropdown">
                    <ul :class="['sub-menu-dropdown']">
                        <li @click="onsubMenuSelection('edit', option)" :class="['dropdown-item']">
                            <p>Edit</p>
                        </li>
                        <li @click="onsubMenuSelection('delete', option)" :class="['dropdown-item']">
                            <p>Delete</p>
                        </li>
                    </ul>
                </div>
            </li>
            <li class="border-top dropdown-item text-center p-0" @click="emit('create')" v-if="showAddIcon">+</li>
        </ul>
    </div>

</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { emitter } from '@/main';

const props = defineProps({
    optionsList: {
        required: true
    },
    title: {
        type: String,
        default: "Select"
    },
    isCustomClass: {
        type: Boolean
    },
    showAddIcon: {
        type: Boolean,
        default: false
    },
    customClass: {
        type: String,
        default: ''
    },
    showIcons: {
        type: Boolean
    },
    defaultId: {
        type: String,
        default: null
    }
})

const emit = defineEmits(['create', 'onItemSelection', 'onSubMenuSelection'])
const showSubMenu = ref(false);
const hoverredId = ref(null);

onMounted(() => {
    emitter.on("closeDdl", () => toggleDropdown(false, true));
    if (props.defaultId) {
        props.optionsList.forEach(item => {
            if (item.id == props.defaultId) {
                selected.value = item.label
                selectedId.value = item.id
            }
        })
    }
});
    

const selected = ref(null);
const selectedId = ref(null);
const isOpen = ref(false)


const onsubMenuSelection = (id, option) => {
    emit("onSubMenuSelection", id, option)
}
const toggleDropdown = (value, isEmitter = false) => {
    if (!isEmitter) emitter.emit("closeDdl")
    isOpen.value = value;
    showSubMenu.value = false;
}

const onMoreOptions = (item) => {
    showSubMenu.value = true;
    hoverredId.value = item.id
}

const selectOption = (option) => {
    selected.value = option.label
    selectedId.value = option.id
    isOpen.value = false
    emit("onItemSelection", option)
}
</script>

<style scoped>
.dropdown {
    position: relative;
}

.dropdown-icons {
    margin-left: 1rem;
    display: flex;
    gap: .3rem;
}

.dropdown-button {
    /* padding: 10px 14px; */
    background-color: #e4e5e7;
    border: none;
    font-family: system-ui, -apple-system, sans-serif !important;
    border-radius: 6px;
    cursor: pointer;
    font-size: 15px;
    display: flex;
    justify-content: space-between;
    transition: background-color 0.3s;
    color: rgb(46, 46, 46);
}

.dropdown-button-white {
    background-color: #ffffff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 15px;
    padding-left: 0;
    display: flex;
    justify-content: space-between;
    transition: background-color 0.3s;
    color: rgb(46, 46, 46) !important;
}

.dropdown-button-white:hover {
    background-color: #ffffff !important;
}

.dropdown-button:hover {
    background-color: #e4e5e7;
}

.arrow-icon {
    margin-top: 2px;
    margin-left: 5px;
    transition: transform 0.3s ease;
}

.arrow-icon.rotated {
    transform: rotate(180deg);
}

.dropdown-menu {
    position: absolute;
    top: 100%;
    left: 0;
    background-color: #fff;
    border: 1px solid #ccc;
    border-radius: 6px;
    margin-top: 4px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
    z-index: 10;
    padding: 5px 0px;
}

.sub-menu-dropdown {
    position: absolute;
    top: 0;
    left: 100%;
    background-color: #fff;
    border: 1px solid #ccc;
    border-radius: 6px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
    z-index: 10;
    padding: 5px 0px;
    white-space: nowrap;
}

.dropdown-icon-menu {
    padding: 5px 5px 5px 20px;
    cursor: pointer;
    text-align: left;
    transition: background-color 0.2s;
    max-width: 300px;
    justify-content: space-between;

    p {
        margin: 0;
        padding: 0;
        color: rgb(46, 46, 46) !important;
        max-width: 300px;
        width: max-content;
    }
}

.dropdown-menu-light {
    position: absolute;
    top: 100%;
    right: 30%;
    background-color: #fff;
    border: 1px solid #ccc;
    border-radius: 6px;
    margin-top: 4px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
    z-index: 10;
    padding: 5px 0px;
}

.light-bg {
    background-color: #fff !important;
}

.dropdown-item {
    padding: 5px 20px;
    cursor: pointer;
    text-align: left;
    transition: background-color 0.2s;
    max-width: 300px;

    p {
        margin: 0;
        padding: 0;
        color: rgb(46, 46, 46) !important;
        max-width: 300px;
        width: max-content;
    }
}

.dropdown-item:hover {
    background-color: #d1d2d3;
}
</style>