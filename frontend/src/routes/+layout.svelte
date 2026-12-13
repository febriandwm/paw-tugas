<script lang="ts">
  import type { Snippet } from "svelte";
  import { sesi, logout } from "../lib/auth.svelte";

  let { children }: { children: Snippet } = $props();
</script>

<nav>
  <div class="menu">
    <a href="/">Beranda</a>
    <a href="/admin">Kelola Mahasiswa</a>
  </div>
  <div class="auth">
    {#if sesi.token}
      <span>{sesi.user?.nama ?? "Admin"}</span>
      <button onclick={logout}>Logout</button>
    {:else}
      <a href="/login">Login</a>
    {/if}
  </div>
</nav>

<main>
  {@render children()}
</main>

<style>
  :global(body) {
    font-family: system-ui, sans-serif;
    margin: 0;
    color: #1f2937;
  }
  nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem 1.25rem;
    border-bottom: 1px solid #e5e7eb;
  }
  .menu, .auth {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  a { color: #2563eb; text-decoration: none; font-weight: 500; }
  button {
    padding: 0.35rem 0.75rem;
    background: #dc2626;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  main {
    max-width: 860px;
    margin: 1.5rem auto;
    padding: 0 1rem;
  }
</style>
