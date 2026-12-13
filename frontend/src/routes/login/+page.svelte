<script lang="ts">
  import { goto } from "$app/navigation";
  import { loginApi, registerApi, ApiError } from "../../lib/api";
  import { simpanSesi } from "../../lib/auth.svelte";

  let modeRegister = $state(false);
  let nama = $state("");
  let email = $state("");
  let password = $state("");
  let mengirim = $state(false);
  let pesan = $state("");
  let sukses = $state("");

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    pesan = "";
    sukses = "";

    if (modeRegister && nama.trim().length < 3) return (pesan = "Nama minimal 3 karakter.");
    if (!email.includes("@")) return (pesan = "Format email tidak valid.");
    if (password.length < 6) return (pesan = "Password minimal 6 karakter.");

    mengirim = true;
    try {
      if (modeRegister) {
        await registerApi(nama.trim(), email.trim(), password);
        sukses = "Registrasi berhasil, silakan login.";
        modeRegister = false;
        password = "";
      } else {
        const res = await loginApi(email.trim(), password);
        simpanSesi(res.token, res.user);
        goto("/admin");
      }
    } catch (e) {
      pesan = e instanceof ApiError ? e.message : "Terjadi kesalahan.";
    } finally {
      mengirim = false;
    }
  }
</script>

<div class="card">
  <h1>{modeRegister ? "Register" : "Login"}</h1>

  {#if pesan}<p class="error">{pesan}</p>{/if}
  {#if sukses}<p class="sukses">{sukses}</p>{/if}

  <form onsubmit={submit}>
    {#if modeRegister}
      <input bind:value={nama} placeholder="Nama Lengkap" />
    {/if}
    <input type="email" bind:value={email} placeholder="Email" />
    <input type="password" bind:value={password} placeholder="Password" />
    <button type="submit" disabled={mengirim}>
      {mengirim ? "Memproses..." : modeRegister ? "Daftar" : "Masuk"}
    </button>
  </form>

  <p class="toggle">
    <button type="button" class="link" onclick={() => { modeRegister = !modeRegister; pesan = ""; }}>
      {modeRegister ? "Sudah punya akun? Login" : "Belum punya akun? Register"}
    </button>
  </p>
</div>

<style>
  .card {
    max-width: 340px;
    margin: 2rem auto;
    padding: 1.25rem;
    border: 1px solid #ddd;
    border-radius: 6px;
  }
  form { display: flex; flex-direction: column; gap: 0.7rem; }
  input { padding: 0.45rem; border: 1px solid #ccc; border-radius: 4px; }
  button[type="submit"] {
    padding: 0.55rem;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  .link { background: none; border: none; color: #2563eb; cursor: pointer; }
  .toggle { margin-top: 1rem; text-align: center; }
  .error { color: #dc2626; }
  .sukses { color: #16a34a; }
</style>
