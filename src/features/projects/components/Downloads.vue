<script setup lang="ts">
export interface Props {
  googlePlay?: string;
  appStore?: string;
}

const props = defineProps<Props>();
</script>

<template>
  <div class="downloads">
    <h3 class="downloads-title">Download the App</h3>
    <div class="downloads-buttons">
      <a
        v-if="props.googlePlay"
        :href="props.googlePlay"
        target="_blank"
        rel="noopener noreferrer"
        class="downloads-btn downloads-btn-google"
      >
        <svg class="downloads-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92z" fill="url(#google-play-tl)"/>
          <path d="M14.37 13.468l4.392-4.114-4.392-4.392v2.926l2.926.002-2.926 2.924v2.654z" fill="url(#google-play-tr)"/>
          <path d="M3.61 22.186L14.37 13.468l-1.87-1.87-9.05 9.048a.996.996 0 01-.61.92V2.734a1 1 0 01.61-.92l9.17 9.17-1.87 1.868-4.75-4.746v2.926l3.25 3.25-3.25 3.25v2.926l4.39-4.39-2.93-2.926-1.87 1.87z" fill="url(#google-play-body)"/>
          <defs>
            <linearGradient id="google-play-tl" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#66ABFF"/>
              <stop offset="100%" stop-color="#4285F4"/>
            </linearGradient>
            <linearGradient id="google-play-tr" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#5BB974"/>
              <stop offset="100%" stop-color="#3B8532"/>
            </linearGradient>
            <linearGradient id="google-play-body" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#FFC54D"/>
              <stop offset="100%" stop-color="#FFA12D"/>
            </linearGradient>
          </defs>
        </svg>
        <div class="downloads-text">
          <span class="downloads-text-label">GET IT ON</span>
          <span class="downloads-text-name">Google Play</span>
        </div>
      </a>
      <a
        v-if="props.appStore"
        :href="props.appStore"
        target="_blank"
        rel="noopener noreferrer"
        class="downloads-btn downloads-btn-apple"
      >
        <svg class="downloads-icon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
        </svg>
        <div class="downloads-text">
          <span class="downloads-text-label">Download on the</span>
          <span class="downloads-text-name">App Store</span>
        </div>
      </a>
    </div>
  </div>
</template>

<style scoped lang="scss">
.downloads {
  width: 100%;
  grid-column: 1 / 13;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-lg);
  padding: var(--space-xl) 0;

  @include mixins.mq("md") {
    grid-column: 3 / 11;
  }

  @include mixins.mq("lg") {
    grid-column: 4 / 10;
  }

  &-title {
    font-size: var(--font-size-title-sm);
    line-height: var(--line-height-md);
    color: var(--color-text-100);
  }

  &-buttons {
    display: flex;
    gap: var(--space-md);
    flex-wrap: wrap;
    justify-content: center;
  }

  &-btn {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    padding: var(--space-sm) var(--space-lg);
    border-radius: var(--radius-xl);
    text-decoration: none;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    border: 1px solid var(--color-background-400);

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    }

    &:active {
      transform: translateY(0);
    }

    &-google {
      background-color: #1a1a1a;
      color: white;

      &:hover {
        background-color: #2a2a2a;
      }
    }

    &-apple {
      background-color: #1a1a1a;
      color: white;

      &:hover {
        background-color: #2a2a2a;
      }
    }
  }

  &-icon {
    width: 32px;
    height: 32px;
    flex-shrink: 0;
  }

  &-text {
    display: flex;
    flex-direction: column;
    line-height: 1.1;

    &-label {
      font-size: 10px;
      font-weight: 400;
      opacity: 0.8;
    }

    &-name {
      font-size: 18px;
      font-weight: 600;
    }
  }
}
</style>
