<template>
    
    <svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="23px" height="23px" version="1.1" style="shape-rendering:geometricPrecision; text-rendering:geometricPrecision; image-rendering:optimizeQuality; fill-rule:evenodd; clip-rule:evenodd"
viewBox="0 0 23 23"
 xmlns:xlink="http://www.w3.org/1999/xlink"
 xmlns:xodm="http://www.corel.com/coreldraw/odm/2003">
 <g id="Camada_x0020_1">
  <g id="_1919290857344">
   <path :class="`fill=${fill}`" d="M7 10.47c0,0.13 0.02,0.76 0.07,0.8 0.07,0.08 0.22,-0.09 0.57,-0.23 0.72,-0.29 2.73,-0.74 2.73,0.52 0,0.26 -0.12,0.65 -0.18,0.89 -0.09,0.29 -0.16,0.57 -0.24,0.87 -0.28,1.12 -0.65,2.34 -0.93,3.46 -0.29,1.14 -0.75,1.97 -0.04,2.5 0.28,0.21 0.62,0.19 0.9,0.23 0.21,0.04 0.82,-0.04 1,-0.07 0.34,-0.07 0.63,-0.13 0.93,-0.21 0.89,-0.22 1.64,-0.51 2.46,-0.87 0.12,-0.06 0.25,-0.12 0.37,-0.19 0.09,-0.06 0.27,-0.18 0.36,-0.21 0,-1.14 -0.02,-0.82 -0.64,-0.57 -0.2,0.07 -0.47,0.15 -0.67,0.2 -0.45,0.11 -1.31,0.2 -1.73,-0.06 -0.55,-0.33 -0.28,-1.07 -0.14,-1.55l1.39 -5.21c0.16,-0.59 0.42,-1.19 -0.19,-1.63 -0.66,-0.46 -2.12,-0.12 -2.83,0.05 -0.65,0.16 -2.17,0.67 -2.83,1.07 -0.09,0.06 -0.27,0.18 -0.36,0.21z"/>
   <path :class="`fill=${fill}`" d="M10.6 6.27c0,0.65 0.17,1.06 0.59,1.47 1.19,1.14 3.18,0.26 3.18,-1.37 0,-0.38 -0.14,-0.8 -0.34,-1.07 -1.17,-1.61 -3.43,-0.62 -3.43,0.97z"/>
  </g>
 </g>
</svg>

</template>

<script lang="ts">

import { defineComponent } from 'vue';

export default defineComponent({
    name: 'InfoIcon',
    props: {
        fill: {
            type: String,
            default: 'black'
        }
    }
});

</script>