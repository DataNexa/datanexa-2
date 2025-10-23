<template>
    
    <svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="23px" height="23px" version="1.1" style="shape-rendering:geometricPrecision; text-rendering:geometricPrecision; image-rendering:optimizeQuality; fill-rule:evenodd; clip-rule:evenodd"
    viewBox="0 0 23 23"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    xmlns:xodm="http://www.corel.com/coreldraw/odm/2003">
    <g id="Camada_x0020_1">
    <g id="_1918967116528">
    <path :class="`fill=${fill}`" d="M18 14.59l0 -8.41c0,-0.42 -0.23,-0.64 -0.64,-0.64l-12.72 0c-0.41,0 -0.64,0.23 -0.64,0.64l0 8.41c0,0.29 0.11,0.48 0.31,0.57 0.26,0.13 2.18,0.07 2.55,0.07l4.38 0c0.3,0 0.4,0.14 0.59,0.28 0.53,0.43 2.49,2.04 2.94,2.34 0,-0.32 -0.07,-2.15 0.06,-2.35 0.12,-0.18 0.25,-0.27 0.54,-0.27 0.54,0 1.08,0 1.62,0 0.28,0 0.53,0.02 0.73,-0.08 0.18,-0.1 0.28,-0.29 0.28,-0.56zm1.07 -8.64l0 8.88c0,0.35 -0.22,0.77 -0.46,1.01 -0.23,0.23 -0.67,0.47 -1.02,0.47l-1.75 0 0 2.75c0,0.25 -0.23,0.47 -0.6,0.47 -0.22,0 -1.03,-0.71 -1.24,-0.88 -0.9,-0.74 -1.92,-1.51 -2.8,-2.24 -0.09,-0.07 -0.06,-0.08 -0.17,-0.1l-6.35 0c-0.43,0 -0.62,-0.03 -0.9,-0.18 -0.39,-0.21 -0.85,-0.74 -0.85,-1.3l0 -8.88c0,-0.72 0.76,-1.48 1.48,-1.48l13.18 0c0.72,0 1.48,0.76 1.48,1.48z"/>
    <path :class="`fill=${fill}`" d="M15.84 9.24c0,0.37 -0.22,0.61 -0.47,0.61l-8.74 0c-0.25,0 -0.47,-0.24 -0.47,-0.61 0,-0.21 0.26,-0.47 0.47,-0.47l8.74 0c0.23,0 0.47,0.25 0.47,0.47z"/>
    <path :class="`fill=${fill}`" d="M15.84 11.39c0,0.38 -0.22,0.61 -0.47,0.61l-4.44 0c-0.24,0 -0.47,-0.23 -0.47,-0.61 0,-0.21 0.26,-0.47 0.47,-0.47l4.44 0c0.23,0 0.47,0.25 0.47,0.47z"/>
    </g>
    </g>
</svg>

</template>

<script lang="ts">

import { defineComponent } from 'vue';

export default defineComponent({
    name: 'CommentIcon',
    props: {
        fill: {
            type: String,
            default: 'black'
        }
    }
});

</script>