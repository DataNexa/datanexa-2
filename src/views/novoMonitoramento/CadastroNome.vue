<template>

    <form>
        <div class="mb-3">
            <label class="form-label">Titulo do Monitoramento</label>
            <input v-model="titulo" type="text" class="form-control"  aria-describedby="emailHelp">
            <div class="form-text"></div>
        </div>
        <div class="mb-3">
            <label class="form-label">Descrição do Monitoramento</label>
            <input v-model="descricao" type="text" class="form-control"  aria-describedby="emailHelp">
            <div class="form-text"></div>
        </div>

        <button type="button" @click="next" class="btn btn-outline-dark d-block ms-auto">Próximo</button>
    </form>

</template>

<script lang="ts">
import { defineComponent } from 'vue';

    export default defineComponent({
        name: 'CadastroNome',
        data() {
            return {
                titulo:'',
                descricao:''
            }
        },
        methods: {
            next(){

                if(this.titulo === ''){
                    alert('O titulo é obrigatório');
                    return;
                }

                if(this.descricao === ''){
                    alert('A descrição é obrigatória');
                    return;
                }

                this.$emit('next-step', 'step1', { titulo: this.titulo, descricao: this.descricao });
            }
        }
    });


</script>