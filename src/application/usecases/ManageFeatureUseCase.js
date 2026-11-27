import { DesaPotensi } from '../../domain/entities/DesaPotensi';
import { UmkmLocation } from '../../domain/entities/UmkmLocation';

export class ManageFeatureUseCase {
  constructor(repository) {
    this.repository = repository;
  }

  async saveDesa(rawInput) {
    const entity = new DesaPotensi(rawInput);
    const check = entity.validate();
    if (!check.valid) {
      throw new Error(check.errors.join(' '));
    }
    return await this.repository.saveDesa(entity);
  }

  async deleteDesa(id) {
    if (!id) throw new Error('ID desa tidak valid.');
    return await this.repository.deleteDesa(id);
  }

  async saveUmkm(rawInput) {
    const entity = new UmkmLocation(rawInput);
    const check = entity.validate();
    if (!check.valid) {
      throw new Error(check.errors.join(' '));
    }
    return await this.repository.saveUmkm(entity);
  }

  async deleteUmkm(id) {
    if (!id) throw new Error('ID UMKM tidak valid.');
    return await this.repository.deleteUmkm(id);
  }
}
