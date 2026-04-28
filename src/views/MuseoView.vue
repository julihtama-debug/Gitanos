<template>
  <a-scene background="color: #1a1a2e">

    <a-assets>
      <a-asset-item id="escenario" src="museo_forma.glb"></a-asset-item>
    </a-assets>

    <!-- LUCES -->
    <a-light type="ambient"     color="#ffffff" intensity="0.8"></a-light>
    <a-light type="directional" color="#fff8e7" intensity="1.2" position="2 4 2"></a-light>
    <a-light type="point"       color="#c9a96e" intensity="1.0" position="0 3 0"></a-light>

    <!-- ESCENARIO — escala reducida 1/1.5 ≈ 0.67 -->
    <a-gltf-model
      src="#escenario"
      position="0 0 0"
      rotation="0 0 0"
      scale="0.67 0.67 0.67"
    ></a-gltf-model>

    <!-- CÁMARA — subida a y=2.4 -->
    <a-entity position="0 2.4 2">
      <a-camera
        look-controls
        wasd-controls="acceleration: 20"
      >
        <a-cursor color="#ffffff" opacity="0.6"></a-cursor>
      </a-camera>
    </a-entity>

  </a-scene>
</template>

<script setup></script>