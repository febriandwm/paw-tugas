<script lang="ts">
  import type { Snippet } from "svelte";
  import { goto } from "$app/navigation";
  import { sesi } from "../../lib/auth.svelte";

  let { children }: { children: Snippet } = $props();

  $effect(() => {
    if (!sesi.token) {
      goto("/login");
    }
  });
</script>

{#if sesi.token}
  {@render children()}
{:else}
  <p>Mengalihkan ke halaman login...</p>
{/if}
