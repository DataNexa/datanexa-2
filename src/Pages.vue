<template>

    <div class="container-fluid bg-dark">
        
        <div class="row">

            <div :class="`col-3 col-lg-${fechado ? '1' : '2'} p-0`" style="position:relative;">
                <MenuComponent @onFechadoAberto="onchange"/>
            </div>

            <div :class="`col-9 col-lg-${fechado ? '11' : '10'}`">
                <router-view />
            </div>

        </div>

    </div>

</template>

<script lang="ts">

    import { defineComponent } from 'vue';

    import MenuComponent from './components/MenuCompontent.vue';

    export default defineComponent({
        name: 'Pages',
        data() {
            return {
                fechado:false
            }
        },
        components: {
            MenuComponent
        },
        methods: {
            onchange(status:boolean){
                this.fechado = status;
            }
        }
    });

</script>

<style scoped>

.bg-dark {
    background-color: #F0EFF5 !important;
}

.bg-light {
    background-color: #FAFAFC !important;
}

</style>