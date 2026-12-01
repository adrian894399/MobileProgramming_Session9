import React, { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Keyboard,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {
  ambilSemuaLaporan,
  hapusLaporan,
  initDatabase,
  LaporanLapangan,
  StatusKondisi,
  tambahLaporan,
  updateLaporan,
} from './database';

const OPSI_KONDISI: StatusKondisi[] = ['Aman', 'Perlu Perbaikan', 'Bahaya'];

const showAlert = (title: string, message: string) => {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    window.alert(`${title}\n\n${message}`);
    return;
  }
  Alert.alert(title, message);
};

const showConfirm = (
  title: string,
  message: string,
  onConfirm: () => Promise<void> | void
) => {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    if (window.confirm(`${title}\n\n${message}`)) {
      void onConfirm();
    }
    return;
  }
  Alert.alert(title, message, [
    { text: 'Batal', style: 'cancel' },
    {
      text: 'Hapus',
      style: 'destructive',
      onPress: () => {
        void onConfirm();
      },
    },
  ]);
};

function LaporanContent() {
  const [daftarLaporan, setDaftarLaporan] = useState<LaporanLapangan[]>([]);
  const [lokasi, setLokasi] = useState('');
  const [kondisi, setKondisi] = useState<StatusKondisi>('Aman');
  const [deskripsi, setDeskripsi] = useState('');
  const [editId, setEditId] = useState<number | null>(null);
  const [sedangMemuat, setSedangMemuat] = useState(true);
  const [sedangMenyimpan, setSedangMenyimpan] = useState(false);

  useEffect(() => {
    let aktif = true;
    const setup = async () => {
      try {
        await initDatabase();
        const data = await ambilSemuaLaporan();
        if (aktif) {
          setDaftarLaporan(data);
        }
      } catch (error) {
        console.error('Gagal menginisialisasi database:', error);
        if (aktif) {
          showAlert('Error', 'Gagal membuka database lokal.');
        }
      } finally {
        if (aktif) {
          setSedangMemuat(false);
        }
      }
    };
    void setup();

    return () => {
      aktif = false;
    };
  }, []);

  const muatData = async () => {
    const data = await ambilSemuaLaporan();
    setDaftarLaporan(data);
  };

  const resetForm = () => {
    setLokasi('');
    setKondisi('Aman');
    setDeskripsi('');
    setEditId(null);
  };

  const handleSimpan = async () => {
    if (sedangMenyimpan) {
      return;
    }
    if (!lokasi.trim()) {
      showAlert('Validasi', 'Nama lokasi wajib diisi.');
      return;
    }

    setSedangMenyimpan(true);
    try {
      await initDatabase();
      if (editId !== null) {
        await updateLaporan(editId, lokasi, kondisi, deskripsi);
        showAlert('Sukses', 'Laporan berhasil diperbarui.');
      } else {
        await tambahLaporan(lokasi, kondisi, deskripsi);
        showAlert('Sukses', 'Laporan baru berhasil disimpan.');
      }

      Keyboard.dismiss();
      resetForm();
      await muatData();
    } catch (error) {
      console.error('Gagal menyimpan laporan:', error);
      showAlert('Error', 'Terjadi kesalahan saat menyimpan laporan.');
    } finally {
      setSedangMenyimpan(false);
    }
  };

  const handleEdit = (item: LaporanLapangan) => {
    setEditId(item.id);
    setLokasi(item.lokasi);
    setKondisi(item.kondisi);
    setDeskripsi(item.deskripsi ?? '');
  };

  const handleHapus = (id: number) => {
    showConfirm('Konfirmasi', 'Hapus laporan kondisi ini?', async () => {
      try {
        await hapusLaporan(id);
        if (editId === id) {
          resetForm();
        }
        await muatData();
      } catch (error) {
        console.error('Gagal menghapus laporan:', error);
        showAlert('Error', 'Terjadi kesalahan saat menghapus laporan.');
      }
    });
  };

  const getBadgeColor = (status: string) => {
    switch (status) {
      case 'Aman':
        return '#2e7d32';
      case 'Perlu Perbaikan':
        return '#ed6c02';
      case 'Bahaya':
        return '#d32f2f';
      default:
        return '#555';
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar style="dark" />
      <View style={styles.headerContainer}>
        <Text style={styles.header}>Laporan Kondisi Lapangan</Text>
        <Text style={styles.subHeader}>Adrian Akbar Firdaus - 41155050240017</Text>
      </View>

      {/* FORM INPUT */}
      <View style={styles.formCard}>
        <Text style={styles.label}>Lokasi / Titik Pantau</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: Gudang Sektor B / Tiang Listrik #12"
          placeholderTextColor="#999"
          value={lokasi}
          onChangeText={setLokasi}
        />

        <Text style={styles.label}>Status Kondisi</Text>
        <View style={styles.statusContainer}>
          {OPSI_KONDISI.map((item) => (
            <TouchableOpacity
              key={item}
              activeOpacity={0.8}
              style={[
                styles.statusButton,
                kondisi === item && {
                  backgroundColor: getBadgeColor(item),
                  borderColor: getBadgeColor(item),
                },
              ]}
              onPress={() => setKondisi(item)}
            >
              <Text
                style={[styles.statusText, kondisi === item && { color: '#fff' }]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Catatan / Deskripsi</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Detail temuan di lapangan..."
          placeholderTextColor="#999"
          value={deskripsi}
          onChangeText={setDeskripsi}
          multiline
        />

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.btnSimpan, sedangMenyimpan && styles.btnDisabled]}
            activeOpacity={0.8}
            disabled={sedangMenyimpan}
            onPress={() => void handleSimpan()}
          >
            <Text style={styles.btnText}>
              {editId !== null ? 'Update Laporan' : 'Simpan Laporan'}
            </Text>
          </TouchableOpacity>

          {editId !== null && (
            <TouchableOpacity
              style={styles.btnBatal}
              activeOpacity={0.8}
              onPress={resetForm}
            >
              <Text style={styles.btnText}>Batal</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* DAFTAR LAPORAN */}
      <FlatList
        data={daftarLaporan}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {sedangMemuat
              ? 'Memuat data laporan...'
              : 'Belum ada data laporan lapangan.'}
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.lokasi}</Text>
              <View
                style={[
                  styles.badge,
                  { backgroundColor: getBadgeColor(item.kondisi) },
                ]}
              >
                <Text style={styles.badgeText}>{item.kondisi}</Text>
              </View>
            </View>

            <Text style={styles.cardDate}>{item.tanggal}</Text>
            {item.deskripsi ? (
              <Text style={styles.cardDesc}>{item.deskripsi}</Text>
            ) : null}

            <View style={styles.cardActions}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => handleEdit(item)}
              >
                <Text style={styles.linkEdit}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => handleHapus(item.id)}
              >
                <Text style={styles.linkHapus}>Hapus</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

export default function LaporanScreen() {
  return (
    <SafeAreaProvider>
      <LaporanContent />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8',
    padding: 16,
  },
  headerContainer: {
    marginBottom: 12,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  subHeader: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0284c7',
    marginTop: 2,
  },
  formCard: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    backgroundColor: '#fafafa',
    color: '#222',
  },
  textArea: {
    height: 70,
    textAlignVertical: 'top',
  },
  statusContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  statusButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  btnSimpan: {
    flex: 1,
    backgroundColor: '#0284c7',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnDisabled: {
    opacity: 0.6,
  },
  btnBatal: {
    backgroundColor: '#64748b',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    marginTop: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    flex: 1,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  cardDate: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
    marginBottom: 6,
  },
  cardDesc: {
    fontSize: 14,
    color: '#444',
    marginBottom: 10,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 8,
  },
  linkEdit: {
    color: '#0284c7',
    fontWeight: '600',
  },
  linkHapus: {
    color: '#d32f2f',
    fontWeight: '600',
  },
});
