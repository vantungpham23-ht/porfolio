<script setup lang="ts">
import { ref, onMounted } from "vue";

export interface Props {
  src: string;
  alt?: string;
  caption?: string;
}

const props = defineProps<Props>();
const wrapperRef = ref<HTMLDivElement | null>(null);
const imgRef = ref<HTMLImageElement | null>(null);
const isLoaded = ref(false);

onMounted(() => {
  if (imgRef.value) {
    imgRef.value.onload = () => {
      isLoaded.value = true;
    };
  }
});
</script>

<template>
  <div class="moodboard" ref="wrapperRef">
    <div class="moodboard-content" :class="{ 'moodboard-content-loaded': isLoaded }">
      <img
        ref="imgRef"
        :src="props.src"
        :alt="props.alt"
        loading="lazy"
        fetchpriority="high"
        class="moodboard-image"
      />
    </div>
    <div class="moodboard-caption" v-if="props.caption">
      <span class="moodboard-caption-text">{{ props.caption }}</span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.moodboard {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
  grid-column: 1 / 13;

  @include mixins.mq("md") {
    grid-column: 3 / 11;
  }

  @include mixins.mq("lg") {
    grid-column: 4 / 10;
  }

  &-content {
    width: 100%;
    max-width: 700px;
    border-radius: var(--radius-xl);
    overflow: hidden;
    background-color: var(--color-background-300);
    opacity: 0;
    transition: opacity 0.5s ease;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    border: 1px solid var(--color-background-400);

    &-loaded {
      opacity: 1;
    }
  }

  &-image {
    width: 100%;
    height: auto;
    display: block;
  }

  &-caption {
    text-align: center;
  }

  &-caption-text {
    font-size: var(--font-size-sm);
    font-weight: 600;
    color: var(--color-text-200);
    font-style: italic;
  }
}
</style>
