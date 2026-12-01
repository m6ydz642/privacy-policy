<script lang="ts">
  import { base } from '$app/paths';

  const introHref = `${base}/nback/intro/`;
</script>

<svelte:head>
  <title>N-Back 트레이닝</title>
  <meta http-equiv="refresh" content="0; url={introHref}" />
  <link rel="canonical" href={introHref} />
</svelte:head>

<p>
  <a href={introHref}>N-Back 앱 소개</a>로 이동합니다…
</p>