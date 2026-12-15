import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Kunci penyimpanan, mirip nama file untuk menyimpan data.
const KUNCI = 'daftar-tugas';

export default function App() {
  const [teks, setTeks] = useState('');     // isi kolom input
  const [tugas, setTugas] = useState([]);   // daftar tugas (list of dict)
  const [siap, setSiap] = useState(false);  // penanda: data lama sudah selesai dimuat

  // 1) Muat data tersimpan. [] di akhir artinya "jalankan sekali saat aplikasi dibuka".
  useEffect(() => {
    async function muat() {
      try {
        const data = await AsyncStorage.getItem(KUNCI);
        if (data) setTugas(JSON.parse(data)); // JSON.parse = json.loads di Python
      } catch (e) {
        console.log('Gagal memuat data', e);
      }
      setSiap(true);
    }
    muat();
  }, []);

  // 2) Simpan data setiap kali `tugas` berubah.
  // Pengecekan `siap` mencegah data lama tertimpa daftar kosong saat pertama dibuka.
  useEffect(() => {
    if (!siap) return;
    AsyncStorage.setItem(KUNCI, JSON.stringify(tugas)).catch((e) =>
      console.log('Gagal menyimpan data', e)
    ); // JSON.stringify = json.dumps di Python
  }, [tugas, siap]);

  function tambah() {
    const bersih = teks.trim();
    if (bersih === '') return;
    const baru = { id: Date.now().toString(), judul: bersih, selesai: false };
    setTugas([baru, ...tugas]); // buat list baru, jangan ubah list lama
    setTeks('');
  }

  function centang(id) {
    // {...t, selesai: ...} mirip {**t, 'selesai': ...} di Python
    setTugas(tugas.map((t) => (t.id === id ? { ...t, selesai: !t.selesai } : t)));
  }

  function hapus(id) {
    setTugas(tugas.filter((t) => t.id !== id));
  }

  const sisa = tugas.filter((t) => !t.selesai).length;

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.judul}>Daftar Tugas</Text>
      <Text style={styles.info}>{sisa} tugas belum selesai</Text>

      <View style={styles.baris}>
        <TextInput
          style={styles.input}
          value={teks}
          onChangeText={setTeks}
          placeholder="Tulis tugas baru"
          onSubmitEditing={tambah}
        />
        <TouchableOpacity style={styles.tombolTambah} onPress={tambah}>
          <Text style={styles.teksTambah}>Tambah</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tugas}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.kosong}>Belum ada tugas. Tambahkan yang pertama.</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <TouchableOpacity style={styles.itemTeks} onPress={() => centang(item.id)}>
              <Text style={[styles.judulItem, item.selesai && styles.selesai]}>
                {item.selesai ? '✓ ' : '○ '}
                {item.judul}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => hapus(item.id)}>
              <Text style={styles.hapus}>Hapus</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F7F5', padding: 24, paddingTop: 72 },
  judul: { fontSize: 28, fontWeight: '700', color: '#1B2A41' },
  info: { fontSize: 14, color: '#52606D', marginTop: 4, marginBottom: 20 },
  baris: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#CBD2D9',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  tombolTambah: { backgroundColor: '#1B2A41', borderRadius: 8, paddingHorizontal: 16, justifyContent: 'center' },
  teksTambah: { color: '#FFFFFF', fontWeight: '600' },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 14,
    marginBottom: 8,
  },
  itemTeks: { flex: 1 },
  judulItem: { fontSize: 16, color: '#1B2A41' },
  selesai: { textDecorationLine: 'line-through', color: '#9AA5B1' },
  hapus: { color: '#B42318', fontWeight: '600', marginLeft: 12 },
  kosong: { color: '#52606D', textAlign: 'center', marginTop: 32 },
});
