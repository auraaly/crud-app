<template>
  <ion-page>
    <ion-header translucent>
      <ion-toolbar color="primary">
        <ion-title>CRUD Data API (Ionic Vue + PHP)</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <!-- ✅ Pesan -->
      <ion-text v-if="message" color="success">
        <p class="ion-text-center">{{ message }}</p>
      </ion-text>

      <!-- ✅ Form -->
      <form @submit.prevent="handleSubmit">
        <ion-item>
          <ion-label position="stacked">Judul</ion-label>
          <ion-input v-model="form.title" placeholder="Masukkan judul" />
        </ion-item>

        <ion-item>
          <ion-label position="stacked">Deskripsi</ion-label>
          <ion-input v-model="form.deskripsi" placeholder="Masukkan deskripsi" />
        </ion-item>

        <div class="ion-margin-top ion-text-center">
          <ion-button type="submit" :disabled="loading" color="primary">
            {{ loading ? 'Loading...' : editId ? 'Update' : 'Tambah' }}
          </ion-button>

          <ion-button
            v-if="editId"
            color="medium"
            fill="outline"
            @click="cancelEdit"
            :disabled="loading"
          >
            Batal
          </ion-button>
        </div>
      </form>

      <!-- ✅ Tabel Data -->
      <ion-list class="ion-margin-top">
        <ion-item lines="full" v-for="item in users" :key="item.id_api">
          <ion-label>
            <h2>{{ item.title }}</h2>
            <p>{{ item.deskripsi }}</p>
          </ion-label>

          <ion-buttons slot="end">
            <ion-button color="warning" @click="editData(item)" :disabled="loading">
              Edit
            </ion-button>
            <ion-button color="danger" @click="deleteData(item.id_api)" :disabled="loading">
              Hapus
            </ion-button>
          </ion-buttons>
        </ion-item>

        <ion-item v-if="!users.length">
          <ion-label class="ion-text-center">Tidak ada data</ion-label>
        </ion-item>
      </ion-list>

      <ion-refresher slot="fixed" @ionRefresh="refreshData">
        <ion-refresher-content pulling-text="Tarik untuk refresh" />
      </ion-refresher>
    </ion-content>
  </ion-page>
</template>

<script setup>
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonText,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonList,
  IonButtons,
  IonRefresher,
  IonRefresherContent
} from '@ionic/vue';
import { ref, onMounted } from 'vue';
import { getUsers, addUser, updateUser, deleteUser } from '@/api';

// 🧠 State
const users = ref([]);
const form = ref({ title: '', deskripsi: '' });
const editId = ref(null);
const loading = ref(false);
const message = ref('');

// ✅ Ambil data saat halaman dibuka
const fetchUsers = async () => {
  loading.value = true;
  try {
    users.value = await getUsers();
    message.value = '';
  } catch (err) {
    message.value = 'Gagal memuat data: ' + err.message;
  } finally {
    loading.value = false;
  }
};

onMounted(fetchUsers);

// ✅ Tambah / Update
const handleSubmit = async () => {
  if (!form.value.title || !form.value.deskripsi) {
    message.value = 'Judul dan deskripsi wajib diisi!';
    return;
  }

  loading.value = true;
  try {
    if (editId.value) {
      await updateUser(editId.value, form.value);
      message.value = 'Data berhasil diperbarui!';
    } else {
      await addUser(form.value);
      message.value = 'Data berhasil ditambahkan!';
    }
    form.value = { title: '', deskripsi: '' };
    editId.value = null;
    fetchUsers();
  } catch (err) {
    message.value = 'Error: ' + err.message;
  } finally {
    loading.value = false;
  }
};

// ✅ Edit
const editData = (item) => {
  form.value = { title: item.title, deskripsi: item.deskripsi };
  editId.value = item.id_api;
};

// ✅ Hapus
const deleteData = async (id) => {
  if (!confirm('Yakin hapus data ini?')) return;
  loading.value = true;
  try {
    await deleteUser(id);
    message.value = 'Data berhasil dihapus!';
    fetchUsers();
  } catch (err) {
    message.value = 'Error: ' + err.message;
  } finally {
    loading.value = false;
  }
};

// ✅ Batal edit
const cancelEdit = () => {
  form.value = { title: '', deskripsi: '' };
  editId.value = null;
};

// ✅ Refresh pull
const refreshData = async (event) => {
  await fetchUsers();
  event.target.complete();
};
</script>

<style scoped>
ion-content {
  --background: #f7f8fa;
}
ion-item {
  --inner-padding-end: 8px;
}
</style>
