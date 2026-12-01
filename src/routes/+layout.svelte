<script lang="ts">
  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href="data:," />
</svelte:head>

<style>
  :global(html) {
    scroll-behavior: smooth;
  }

  :global(body) {
    margin: 0;
  }
</style>

{@render children()}