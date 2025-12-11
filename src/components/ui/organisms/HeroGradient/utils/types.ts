import * as THREE from 'three';

export interface SceneState {
  camera: THREE.OrthographicCamera;
  renderer: THREE.WebGLRenderer;
  fluidTarget1: THREE.WebGLRenderTarget;
  fluidTarget2: THREE.WebGLRenderTarget;
  currentFluidTarget: THREE.WebGLRenderTarget;
  previousFluidTarget: THREE.WebGLRenderTarget;
  fluidMaterial: THREE.ShaderMaterial;
  displayMaterial: THREE.ShaderMaterial;
  fluidPlane: THREE.Mesh;
  displayPlane: THREE.Mesh;
  frameCount: number;
  mouseX: number;
  mouseY: number;
  prevMouseX: number;
  prevMouseY: number;
  lastMoveTime: number;
  animationId: number;
}


