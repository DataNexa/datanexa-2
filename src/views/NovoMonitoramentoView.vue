<template>

    <div class="dn-container">
        <div class="container-fluid">
            <div class="row justify-content-center">
                <div class="col-12 col-lg-8">
                    <h4><IconComponent name="MonitoramentoIcon"/> Novo Monitoramento</h4>
                    <component :is="component"/>
                </div>
            </div>
        </div>
    </div>

</template>


<script lang="ts">

import IconComponent from '@/components/IconComponent.vue';
import { defineComponent } from 'vue';
import CadastroNome from './novoMonitoramento/CadastroNome.vue';

    export default defineComponent({
        name: 'NovoMonitoramentoView',
        components: {
            IconComponent, CadastroNome
        },
        data() {
            return {
                component: 'CadastroNome',
                titulo:'',
                descricao:'',
                hashtags: [] as string[]
            }
        },
        methods: {
            nextStep(step: string, data: any) {
                if (step === 'step1') {
                    
                }
            }
        }
    });

</script>