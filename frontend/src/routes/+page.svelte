<script lang="ts">
  import { onMount } from "svelte";
  import { getAllMahasiswa, ApiError, type Mahasiswa } from "../lib/api";

  let daftar = $state<Mahasiswa[]>([]);
  let cari = $state("");
  let memuat = $state(true);
  let error = $state("");

  let tersaring = $derived(
    daftar.filter(
      (m) =>
        m.nama.toLowerCase().includes(cari.toLowerCase()) ||
        m.nim.includes(cari) ||
        m.jurusan.toLowerCase().includes(cari.toLowerCase())
    )
  );

  let rataIpk = $derived(
    tersaring.length === 0
      ? "0.00"
      : (tersaring.reduce((sum, m) => sum + Number(m.ipk), 0) / tersaring.length).toFixed(2)
  );

  onMount(async () => {
    try {
      daftar = await getAllMahasiswa();
    } catch (e) {
      error = e instanceof ApiError ? e.message : "Gagal memuat data.";
    } finally {
      memuat = false;
    }
  });
</script>

<h1>Data Mahasiswa</h1>
<p>Total: <strong>{tersaring.length}</strong> | Rata-rata IPK: <strong>{rataIpk}</strong></p>

<input class="cari" bind:value={cari} placeholder="Cari NIM, nama, atau jurusan..." />

{#if memuat}
  <p>Memuat data...</p>
{:else if error}
  <p class="error">{error}</p>
{:else if tersaring.length === 0}
  <p>Data tidak ditemukan.</p>
{:else}
  <table>
    <thead>
      <tr>
        <th>NIM</th>
        <th>Nama</th>
        <th>Jurusan</th>
        <th>Angkatan</th>
        <th>IPK</th>
      </tr>
    </thead>
    <tbody>
      {#each tersaring as mhs (mhs.id)}
        <tr>
          <td>{mhs.nim}</td>
          <td>{mhs.nama}</td>
          <td>{mhs.jurusan}</td>
          <td>{mhs.angkatan}</td>
          <td>{mhs.ipk}</td>
        </tr>
      {/each}
    </tbody>
  </table>
{/if}

<style>
  .cari {
    width: 100%;
    max-width: 300px;
    padding: 0.45rem;
    margin-bottom: 1rem;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #e5e7eb; padding: 0.5rem; text-align: left; }
  th { background: #f3f4f6; }
  .error { color: #dc2626; }
</style>
