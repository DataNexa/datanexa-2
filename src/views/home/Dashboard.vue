<template>

    <div class="container-fluid">
        <div class="row">
            <div class="col-12">
                <MonitoramentoHome/>
            </div>
        </div>

        <div class="row">
            <div class="col-12 col-lg-6">
                <!-- Espaço reservado para futuros widgets -->
            </div>
            <div class="col-12 col-lg-6">  
                <!-- Espaço reservado para futuros widgets -->
            </div>
        </div>

    </div>


</template>

<script lang="ts">
import { defineComponent } from 'vue';
import MonitoramentoHome from '../monitoramento/MonitoramentoHome.vue';

export default defineComponent({
    
    name: 'Dashboard',

    components: {
        MonitoramentoHome
    }

});

</script>