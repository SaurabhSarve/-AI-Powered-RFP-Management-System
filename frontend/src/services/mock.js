// If backend isn't available during early UI dev, you can swap imports to use this mock
export const mockRfps = [
  {
    _id: 'rfp1',
    title: 'Laptops & Monitors',
    description: '20 laptops, 15 monitors',
    budget: 50000,
    deliveryDays: 30,
    items: [{ name: 'Laptop', quantity: 20 }, { name: 'Monitor', quantity: 15 }],
    createdAt: new Date().toISOString()
  }
];

export const mockVendors = [
  { _id: 'v1', name: 'Acme Electronics', email: 'acme@example.com', contactPerson: 'Alice' },
  { _id: 'v2', name: 'Delta Supplies', email: 'delta@example.com', contactPerson: 'Bob' }
];
