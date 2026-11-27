import { IWebGisRepository } from '../../domain/repositories/IWebGisRepository';
import { DesaPotensi } from '../../domain/entities/DesaPotensi';
import { UmkmLocation } from '../../domain/entities/UmkmLocation';
import { supabase, isSupabaseConfigured } from './supabaseClient';
import { INITIAL_DESA_DATA, INITIAL_UMKM_DATA } from '../seed/initialBulunganData';

export class SupabaseWebGisRepository extends IWebGisRepository {
  async getAllDesa() {
    if (!isSupabaseConfigured || !supabase) {
      return INITIAL_DESA_DATA.map((row) => new DesaPotensi(row));
    }
    const { data, error } = await supabase
      .from('potensi_desa')
      .select('*')
      .order('kecamatan', { ascending: true })
      .order('desa_kelur', { ascending: true });

    if (error) {
      console.warn('Fallback ke data lokal karena:', error.message);
      return INITIAL_DESA_DATA.map((row) => new DesaPotensi(row));
    }
    if (!data || data.length === 0) {
      return INITIAL_DESA_DATA.map((row) => new DesaPotensi(row));
    }
    return data.map((row) => new DesaPotensi(row));
  }

  async saveDesa(entity) {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Supabase belum dikonfigurasi pada file .env.');
    }
    const payload = entity.toPersistencePayload();
    if (entity.id && !String(entity.id).startsWith('local-')) {
      const { data, error } = await supabase
        .from('potensi_desa')
        .update({ ...payload, updated_at: new Date().toISOString() })
        .eq('id', entity.id)
        .select()
        .single();

      if (error) throw new Error(`Gagal memperbarui desa: ${error.message}`);
      return new DesaPotensi(data);
    }

    const { data, error } = await supabase
      .from('potensi_desa')
      .insert(payload)
      .select()
      .single();

    if (error) throw new Error(`Gagal menambah desa: ${error.message}`);
    return new DesaPotensi(data);
  }

  async deleteDesa(id) {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Supabase belum dikonfigurasi pada file .env.');
    }
    const { error } = await supabase.from('potensi_desa').delete().eq('id', id);
    if (error) throw new Error(`Gagal menghapus desa: ${error.message}`);
  }

  async getAllUmkm() {
    if (!isSupabaseConfigured || !supabase) {
      return INITIAL_UMKM_DATA.map((row) => new UmkmLocation(row));
    }
    const { data, error } = await supabase
      .from('lokasi_umkm')
      .select('*')
      .order('kecamatan', { ascending: true })
      .order('nama_usaha', { ascending: true });

    if (error) {
      console.warn('Fallback UMKM ke data lokal karena:', error.message);
      return INITIAL_UMKM_DATA.map((row) => new UmkmLocation(row));
    }
    if (!data || data.length === 0) {
      return INITIAL_UMKM_DATA.map((row) => new UmkmLocation(row));
    }
    return data.map((row) => new UmkmLocation(row));
  }

  async saveUmkm(entity) {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Supabase belum dikonfigurasi pada file .env.');
    }
    const payload = entity.toPersistencePayload();
    if (entity.id && !String(entity.id).startsWith('local-')) {
      const { data, error } = await supabase
        .from('lokasi_umkm')
        .update({ ...payload, updated_at: new Date().toISOString() })
        .eq('id', entity.id)
        .select()
        .single();

      if (error) throw new Error(`Gagal memperbarui UMKM: ${error.message}`);
      return new UmkmLocation(data);
    }

    const { data, error } = await supabase
      .from('lokasi_umkm')
      .insert(payload)
      .select()
      .single();

    if (error) throw new Error(`Gagal menambah UMKM: ${error.message}`);
    return new UmkmLocation(data);
  }

  async deleteUmkm(id) {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Supabase belum dikonfigurasi pada file .env.');
    }
    const { error } = await supabase.from('lokasi_umkm').delete().eq('id', id);
    if (error) throw new Error(`Gagal menghapus UMKM: ${error.message}`);
  }

  async signInAdmin(email, password) {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Isi VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY di file .env terlebih dahulu.');
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error('Email atau kata sandi tidak valid.');

    const role = data?.user?.app_metadata?.role;
    if (role !== 'admin') {
      await supabase.auth.signOut();
      throw new Error('Akun ini tidak memiliki hak akses Administrator.');
    }
    return data.user;
  }

  async signOutAdmin() {
    if (!supabase) return;
    await supabase.auth.signOut();
  }

  async getAdminSession() {
    if (!isSupabaseConfigured || !supabase) return null;
    const { data } = await supabase.auth.getSession();
    const user = data?.session?.user || null;
    if (user && user.app_metadata?.role === 'admin') {
      return user;
    }
    return null;
  }
}
