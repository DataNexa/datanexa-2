<template>

    <Pages />

</template>

<script lang="ts">

    import { defineComponent } from 'vue';

    import Pages from './Pages.vue';

    export default defineComponent({
        name: 'App',
        components: {
            Pages
        }
    });

</script>

<style>

.text-black {
    color: #000000!important;
    fill: #000000!important;
}

.text-gray {
    color: #4D4D4D!important;
    fill: #4D4D4D!important;
}

.text-gray-light {
    color: #999999!important;
    fill: #999999!important;
}

.dn-container {
    background-color: #F7F7F7;
    padding: 20px;
    border-radius: 20px;
}

</style>
