<template>
  <div class="flex min-h-screen flex-col">
    <CommonAppHeader />
    <main class="mx-auto w-full max-w-2xl flex-1 px-4 pb-24 lg:max-w-5xl">
      <slot />
    </main>
    <CommonAppFooter />
  </div>
</template>
