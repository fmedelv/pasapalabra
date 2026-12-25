<script setup lang="ts">
import Icon from './Icon.vue'
import PlayerAvatar from './PlayerAvatar.vue'

/** Avatar pulsable del mando del presentador: abre la cámara o la galería del móvil para poner foto a un jugador. */
const props = defineProps<{
  player: { id: string; name: string; color: string }
  image?: string
  size: number
  sending?: boolean
  disabled?: boolean
}>()
const emit = defineEmits<{ pick: [file: File] }>()

function onChange(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  // Se vacía para poder elegir otra vez la misma imagen si falla el envío.
  input.value = ''
  if (file && !props.disabled) emit('pick', file)
}
</script>

<template>
  <label class="picker" :class="{ disabled, sending }">
    <span class="face">
      <PlayerAvatar :name="player.name" :image="image" :color="player.color" :seed="player.id" :size="size" />
      <span v-if="!disabled" class="badge"><Icon name="camera" /></span>
    </span>
    <slot />
    <input type="file" accept="image/*" :disabled="disabled || sending" :aria-label="`${image ? 'Cambiar' : 'Añadir'} foto de ${player.name}`" @change="onChange" />
  </label>
</template>

<style scoped>
.picker { position: relative; display: flex; align-items: center; gap: 14px; min-width: 44px; min-height: 44px; cursor: pointer; border-radius: 12px; -webkit-tap-highlight-color: transparent; }
.picker.disabled { cursor: default; min-height: 0; min-width: 0; }
.picker:focus-within { outline: 3px solid var(--gold); outline-offset: 2px; }
.face { position: relative; display: inline-grid; flex: none; }
.sending .face { opacity: 0.55; }
.badge { position: absolute; right: -6px; bottom: -6px; width: 20px; height: 20px; display: grid; place-items: center; border-radius: 50%; background: var(--gold); color: var(--stage); }
.badge svg { width: 13px; height: 13px; }
input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: inherit; }
</style>
