<template>

    <component :is="componente"></component>

</template>

<script lang="ts">

import { defineComponent } from 'vue';
import NothingHome from '@/views/home/NothingHome.vue';
import Dashboard from './home/Dashboard.vue';

export default defineComponent({
    name: 'HomeView',
    components: {
        NothingHome, Dashboard
    },
    data() {
        return {
            componente: 'Dashboard'
        }
    },
});

</script>