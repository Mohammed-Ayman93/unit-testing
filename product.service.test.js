const ProductService = require('./product.service');

describe('ProductService', () => {
  let db;
  let service;

  beforeEach(() => {
    db = {
      find: jest.fn(),
      insert: jest.fn(),
    };

    service = new ProductService(db);
  });

  test('getProduct calls db.find with correct id', async () => {
    db.find.mockResolvedValue({ id: '1', name: 'Laptop' });

    await service.getProduct('1');

    expect(db.find).toHaveBeenCalledWith('1');
  });

  test('createProduct calls db.insert', async () => {
    const product = { name: 'Phone' };

    db.insert.mockResolvedValue(product);

    await service.createProduct(product);

    expect(db.insert).toHaveBeenCalledWith(product);
  });

  test('handles db failure', async () => {
    db.find.mockRejectedValue(new Error('DB Error'));

    await expect(service.getProduct('1')).rejects.toThrow('DB Error');
  });
});