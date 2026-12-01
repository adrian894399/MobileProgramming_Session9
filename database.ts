import * as SQLite from 'expo-sqlite';

export type StatusKondisi = 'Aman' | 'Perlu Perbaikan' | 'Bahaya';

export interface LaporanLapangan {
  id: number;
  lokasi: string;
  kondisi: StatusKondisi;
  deskripsi: string;
  tanggal: string;
}

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

// Membuka atau membuat database lokal (menggunakan singleton connection)
export const getDBConnection = async (): Promise<SQLite.SQLiteDatabase> => {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync('laporan_lapangan.db').catch((error) => {
      dbPromise = null;
      throw error;
    });
  }
  return dbPromise;
};

// Membuat tabel jika belum ada
export const initDatabase = async (): Promise<void> => {
  const db = await getDBConnection();
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS laporan (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      lokasi TEXT NOT NULL,
      kondisi TEXT NOT NULL,
      deskripsi TEXT,
      tanggal TEXT NOT NULL
    );
  `);
};

// CREATE: Tambah laporan baru
export const tambahLaporan = async (
  lokasi: string,
  kondisi: StatusKondisi | string,
  deskripsi: string
): Promise<number> => {
  const db = await getDBConnection();
  const tanggal = new Date().toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const result = await db.runAsync(
    'INSERT INTO laporan (lokasi, kondisi, deskripsi, tanggal) VALUES (?, ?, ?, ?)',
    [lokasi.trim(), kondisi, deskripsi.trim(), tanggal]
  );

  return result.lastInsertRowId;
};

// READ: Ambil semua laporan
export const ambilSemuaLaporan = async (): Promise<LaporanLapangan[]> => {
  const db = await getDBConnection();
  const allRows = await db.getAllAsync<LaporanLapangan>(
    'SELECT * FROM laporan ORDER BY id DESC'
  );
  return allRows;
};

// UPDATE: Ubah laporan yang sudah ada
export const updateLaporan = async (
  id: number,
  lokasi: string,
  kondisi: StatusKondisi | string,
  deskripsi: string
): Promise<void> => {
  const db = await getDBConnection();
  await db.runAsync(
    'UPDATE laporan SET lokasi = ?, kondisi = ?, deskripsi = ? WHERE id = ?',
    [lokasi.trim(), kondisi, deskripsi.trim(), id]
  );
};

// DELETE: Hapus laporan berdasarkan ID
export const hapusLaporan = async (id: number): Promise<void> => {
  const db = await getDBConnection();
  await db.runAsync('DELETE FROM laporan WHERE id = ?', [id]);
};
