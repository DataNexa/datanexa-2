<template>

    <div class="dn-container">
        <div class="container-fluid">
            <div class="row">
                <div class="col-12">
                    
                </div>
            </div>
        </div>
    </div>

</template>

<script lang="ts">

import { defineComponent } from 'vue';
import type { Monitoramento } from '@/types/Monitoramento';

export default defineComponent({
    
    created() {
        
    },

    name: 'MonitoramentoHome',
    data() {
        return {
            loading:true,
            monitoramento: null as Monitoramento | null
        }
    },

});

</script>