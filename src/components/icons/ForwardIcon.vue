<template>
    
    <svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="23px" height="23px" version="1.1" style="shape-rendering:geometricPrecision; text-rendering:geometricPrecision; image-rendering:optimizeQuality; fill-rule:evenodd; clip-rule:evenodd"
viewBox="0 0 23 23"
 xmlns:xlink="http://www.w3.org/1999/xlink"
 xmlns:xodm="http://www.corel.com/coreldraw/odm/2003">
 <g id="Camada_x0020_1">
  <g id="_1919299363456">
   <path :class="`fill=${fill}`" d="M14.46 11.91c0,0.44 -0.07,0.46 -0.36,0.76 -0.38,0.37 -2.98,3.01 -3.14,3.11 -0.29,0.18 -0.67,0.12 -0.89,-0.1 -0.07,-0.07 -0.11,-0.12 -0.15,-0.22 -0.24,-0.47 0.06,-0.76 0.32,-1.02 0.2,-0.19 0.38,-0.37 0.57,-0.57 0.2,-0.19 0.37,-0.37 0.56,-0.56 0.14,-0.14 0.48,-0.44 0.57,-0.58 -1.88,0 -3.75,0 -5.63,0 -0.36,0 -0.59,0.04 -0.83,-0.11 -0.21,-0.13 -0.32,-0.35 -0.34,-0.58l0 -0.08c0.02,-0.22 0.13,-0.45 0.34,-0.58 0.24,-0.15 0.47,-0.11 0.83,-0.11l5.63 0c-0.07,-0.1 -1.37,-1.39 -1.49,-1.51 -0.25,-0.24 -0.57,-0.46 -0.61,-0.88 -0.02,-0.19 0.11,-0.44 0.2,-0.53 0.11,-0.11 0.32,-0.24 0.53,-0.24 0.33,0 0.46,0.16 0.63,0.33l2.88 2.88c0.14,0.14 0.38,0.33 0.38,0.59z"/>
   <path :class="`fill=${fill}`" d="M16.86 9.39l0 5.22c0,0.2 -0.09,0.36 -0.2,0.46 -0.5,0.5 -1.27,0.12 -1.27,-0.46l0 -5.22c0,-0.37 0.37,-0.68 0.64,-0.68 0.27,0 0.41,0 0.63,0.22 0.11,0.11 0.2,0.26 0.2,0.46z"/>
  </g>
 </g>
</svg>

</template>

<script lang="ts">

import { defineComponent } from 'vue';

export default defineComponent({
    name: 'ForwardIcon',
    props: {
        fill: {
            type: String,
            default: 'black'
        }
    }
});

</script>