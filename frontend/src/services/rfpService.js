import api from './api';

export default {
  async createRfp(nl_text) {
    const { data } = await api.post('/rfps', { nl_text });
    return data;
  },
  async listRfps() {
    const { data } = await api.get('/rfps');
    return data;
  },
  async getRfp(id) {
    const { data } = await api.get(`/rfps/${id}`);
    return data;
  },
  async sendRfp(id, vendorIds) {
    const { data } = await api.post(`/rfps/${id}/send`, { vendorIds });
    return data;
  },
  async compareRfp(id) {
    const { data } = await api.get(`/rfps/${id}/compare`);
    return data;
  }
};
