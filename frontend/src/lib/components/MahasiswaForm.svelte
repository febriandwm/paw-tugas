<script lang="ts">
  import type { Mahasiswa, MahasiswaInput } from "../api";

  let {
    dataEdit = null,
    mengirim = false,
    onSimpan,
    onBatal,
  }: {
    dataEdit?: Mahasiswa | null;
    mengirim?: boolean;
    onSimpan: (data: MahasiswaInput) => Promise<void>;
    onBatal: () => void;
  } = $props();

  let nim = $state("");
  let nama = $state("");
  let jurusan = $state("");
  let angkatan = $state(2024);
  let ipk = $state(0);
  let errorValidasi = $state("");

  $effect(() => {
    if (dataEdit) {
      nim = dataEdit.nim;
      nama = dataEdit.nama;
      jurusan = dataEdit.jurusan;
      angkatan = dataEdit.angkatan;
      ipk = Number(dataEdit.ipk);
    } else {
      nim = "";
      nama = "";
      jurusan = "";
      angkatan = 2024;
      ipk = 0;
    }
    errorValidasi = "";
  });

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    errorValidasi = "";

    if (nim.trim().length < 5) return (errorValidasi = "NIM minimal 5 karakter.");
    if (nama.trim().length < 3) return (errorValidasi = "Nama minimal 3 karakter.");
    if (jurusan.trim().length < 2) return (errorValidasi = "Jurusan wajib diisi.");
    if (angkatan < 2000 || angkatan > 2030) return (errorValidasi = "Angkatan harus antara 2000 - 2030.");
    if (ipk < 0 || ipk > 4) return (errorValidasi = "IPK harus antara 0.00 - 4.00.");

    await onSimpan({
      nim: nim.trim(),
      nama: nama.trim(),
      jurusan: jurusan.trim(),
      angkatan: Number(angkatan),
      ipk: Number(ipk),
    });
  }
</script>

<form class="form-box" onsubmit={handleSubmit}>
  <h3>{dataEdit ? "Edit Data Mahasiswa" : "Tambah Mahasiswa"}</h3>

  {#if errorValidasi}
    <p class="error">{errorValidasi}</p>
  {/if}

  <div class="grid">
    <input bind:value={nim} placeholder="NIM" />
    <input bind:value={nama} placeholder="Nama Lengkap" />
    <input bind:value={jurusan} placeholder="Jurusan" />
    <input type="number" bind:value={angkatan} placeholder="Angkatan" />
    <input type="number" step="0.01" bind:value={ipk} placeholder="IPK (0 - 4)" />
  </div>

  <div class="aksi">
    <button type="submit" disabled={mengirim}>
      {mengirim ? "Menyimpan..." : dataEdit ? "Update" : "Tambah"}
    </button>
    {#if dataEdit}
      <button type="button" class="batal" onclick={onBatal}>Batal</button>
    {/if}
  </div>
</form>

<style>
  .form-box {
    border: 1px solid #ddd;
    padding: 1rem;
    border-radius: 6px;
    margin-bottom: 1.25rem;
    background: #fafafa;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 0.5rem;
    margin-bottom: 0.75rem;
  }
  input {
    padding: 0.45rem;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
  .aksi {
    display: flex;
    gap: 0.5rem;
  }
  button {
    padding: 0.45rem 0.9rem;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  button:disabled { opacity: 0.6; }
  .batal { background: #6b7280; }
  .error { color: #dc2626; font-size: 0.9rem; margin-bottom: 0.5rem; }
</style>
