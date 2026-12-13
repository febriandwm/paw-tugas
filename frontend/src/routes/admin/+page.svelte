<script lang="ts">
  import { onMount } from "svelte";
  import {
    getAllMahasiswa,
    createMahasiswa,
    updateMahasiswa,
    deleteMahasiswa,
    ApiError,
    type Mahasiswa,
    type MahasiswaInput,
  } from "../../lib/api";
  import MahasiswaForm from "../../lib/components/MahasiswaForm.svelte";

  let daftar = $state<Mahasiswa[]>([]);
  let sedangEdit = $state<Mahasiswa | null>(null);
  let memuat = $state(true);
  let mengirim = $state(false);
  let pesan = $state("");
  let error = $state("");

  let total = $derived(daftar.length);

  async function muatData() {
    memuat = true;
    error = "";
    try {
      daftar = await getAllMahasiswa();
    } catch (e) {
      error = e instanceof ApiError ? e.message : "Gagal memuat data.";
    } finally {
      memuat = false;
    }
  }

  onMount(muatData);

  async function handleSimpan(input: MahasiswaInput) {
    mengirim = true;
    pesan = "";
    error = "";
    try {
      if (sedangEdit) {
        await updateMahasiswa(sedangEdit.id, input);
        pesan = "Data berhasil diperbarui.";
        sedangEdit = null;
      } else {
        await createMahasiswa(input);
        pesan = "Data berhasil ditambahkan.";
      }
      await muatData();
    } catch (e) {
      error = e instanceof ApiError ? e.message : "Gagal menyimpan data.";
    } finally {
      mengirim = false;
    }
  }

  async function handleHapus(id: number) {
    if (!confirm("Hapus data mahasiswa ini?")) return;
    pesan = "";
    error = "";
    try {
      await deleteMahasiswa(id);
      pesan = "Data berhasil dihapus.";
      if (sedangEdit?.id === id) sedangEdit = null;
      await muatData();
    } catch (e) {
      error = e instanceof ApiError ? e.message : "Gagal menghapus data.";
    }
  }
</script>

<h1>Kelola Mahasiswa ({total})</h1>

<MahasiswaForm
  dataEdit={sedangEdit}
  {mengirim}
  onSimpan={handleSimpan}
  onBatal={() => (sedangEdit = null)}
/>

{#if pesan}<p class="sukses">{pesan}</p>{/if}
{#if error}<p class="error">{error}</p>{/if}

{#if memuat}
  <p>Memuat data...</p>
{:else if daftar.length === 0}
  <p>Belum ada data mahasiswa.</p>
{:else}
  <table>
    <thead>
      <tr>
        <th>NIM</th>
        <th>Nama</th>
        <th>Jurusan</th>
        <th>Angkatan</th>
        <th>IPK</th>
        <th>Aksi</th>
      </tr>
    </thead>
    <tbody>
      {#each daftar as mhs (mhs.id)}
        <tr>
          <td>{mhs.nim}</td>
          <td>{mhs.nama}</td>
          <td>{mhs.jurusan}</td>
          <td>{mhs.angkatan}</td>
          <td>{mhs.ipk}</td>
          <td class="aksi">
            <button class="edit" onclick={() => (sedangEdit = mhs)}>Edit</button>
            <button class="hapus" onclick={() => handleHapus(mhs.id)}>Hapus</button>
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
{/if}

<style>
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #e5e7eb; padding: 0.5rem; text-align: left; }
  th { background: #f3f4f6; }
  .aksi { display: flex; gap: 0.4rem; }
  button {
    padding: 0.3rem 0.6rem;
    border: none;
    border-radius: 4px;
    color: white;
    cursor: pointer;
  }
  .edit { background: #d97706; }
  .hapus { background: #dc2626; }
  .sukses { color: #16a34a; }
  .error { color: #dc2626; }
</style>
