export class IWebGisRepository {
  async getAllDesa() { throw new Error('Not implemented'); }
  async saveDesa(_entity) { throw new Error('Not implemented'); }
  async deleteDesa(_id) { throw new Error('Not implemented'); }

  async getAllUmkm() { throw new Error('Not implemented'); }
  async saveUmkm(_entity) { throw new Error('Not implemented'); }
  async deleteUmkm(_id) { throw new Error('Not implemented'); }

  async signInAdmin(_email, _password) { throw new Error('Not implemented'); }
  async signOutAdmin() { throw new Error('Not implemented'); }
  async getAdminSession() { throw new Error('Not implemented'); }
}
