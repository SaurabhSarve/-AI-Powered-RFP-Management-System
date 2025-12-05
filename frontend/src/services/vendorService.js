import api from './api';

export default {
  async listVendors() {
    const { data } = await api.get('/vendors');
    return data;
  },
  async createVendor(payload) {
    const { data } = await api.post('/vendors', payload);
    return data;
  }
};
