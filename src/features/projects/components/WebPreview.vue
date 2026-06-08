<script setup lang="ts">
import { ref, onMounted } from "vue";

export interface Props {
  url: string;
  title?: string;
}

const props = defineProps<Props>();
const wrapperRef = ref<HTMLDivElement | null>(null);
const isLoaded = ref(false);
const hasError = ref(false);

onMounted(() => {
  const iframe = wrapperRef.value?.querySelector("iframe");
  if (iframe) {
    iframe.onload = () => {
      isLoaded.value = true;
    };
    iframe.onerror = () => {
      hasError.value = true;
    };
  }
});
</script>

<template>
  <div class="web-preview" ref="wrapperRef">
    <div class="web-preview-header" v-if="props.title">
      <span class="web-preview-dot web-preview-dot-red"></span>
      <span class="web-preview-dot web-preview-dot-yellow"></span>
      <span class="web-preview-dot web-preview-dot-green"></span>
      <span class="web-preview-url">{{ props.url }}</span>
    </div>
    <div class="web-preview-loading" v-if="!isLoaded && !hasError">
      <div class="web-preview-spinner"></div>
    </div>
    <div class="web-preview-error" v-if="hasError">
      <p>Failed to load preview</p>
    </div>
    <iframe
      :src="props.url"
      :title="props.title"
      allow="fullscreen"
      class="web-preview-frame"
      :class="{ 'web-preview-frame-loaded': isLoaded }"
    />
  </div>
</template>

<style scoped lang="scss">
.web-preview {
  width: 100%;
  grid-column: 1 / 13;
  max-width: 1100px;
  justify-self: center;
  position: relative;
  border-radius: var(--radius-xl);
  overflow: hidden;
  background-color: var(--color-background-300);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  border: 1px solid var(--color-background-400);

  @include mixins.mq("md") {
    grid-column: 1 / 13;
  }

  @include mixins.mq("lg") {
    grid-column: 2 / 12;
  }

  &-header {
    display: flex;
    align-items: center;
    gap: var(--space-xs);
    padding: var(--space-sm) var(--space-md);
    background-color: var(--color-background-400);
    border-bottom: 1px solid var(--color-background-500);
  }

  &-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;

    &-red {
      background-color: #ff5f57;
    }

    &-yellow {
      background-color: #febc2e;
    }

    &-green {
      background-color: #28c840;
    }
  }

  &-url {
    margin-left: var(--space-sm);
    font-size: var(--font-size-sm);
    color: var(--color-text-200);
    font-family: monospace;
  }

  &-frame {
    width: 100%;
    height: 600px;
    border: none;
    display: block;
    opacity: 0;
    transition: opacity 0.4s ease;

    &-loaded {
      opacity: 1;
    }

    @include mixins.mq("md") {
      height: 700px;
    }
  }

  &-loading {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--color-background-300);
  }

  &-spinner {
    width: 40px;
    height: 40px;
    border: 3px solid var(--color-background-400);
    border-top-color: var(--color-primary);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  &-error {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-300);
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
