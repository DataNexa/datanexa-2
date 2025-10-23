<template>
    <component
        :is="iconComponent"
        v-if="iconComponent"
        :class="`fill-${fill}`"
        v-bind="$attrs"
    />
</template>

<script lang="ts">
import { defineComponent, computed, ref, type Component } from 'vue'

const icons = import.meta.glob<{ default: Component }>('./icons/*.vue', { eager: true })

export default defineComponent({
    name: 'Icon',
    props: {
        name: {
            type: String,
            required: true
        },
        fill: {
            type: String,
            default: 'black'
        },
        width: {
            type: [Number, String],
            default: 23
        }
    },

    data() {
        return {
            iconComponent: ref<Component | null>(null)
        }
    },

    created() {
        this.iconComponent = computed<Component | null>(() => {
            const path = `./icons/${this.name}.vue`
            return icons[path]?.default ?? null
        })

        if (!icons[`./icons/${this.name}.vue`]) {
            console.warn(`Icon "${this.name}" not found.`)
            return
        }
    },

})
</script>

<style scoped>
.icon {
    display: inline-block;
}

.fill-black {
    fill: #000;
}

.fill-gray {
    fill: #808080;
}

.fill-white {
    fill: #fff;
}
</style>
