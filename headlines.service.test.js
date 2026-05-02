const HeadlinesService = require('./headlines.service');

describe('HeadlinesService', () => {
  let db;
  let api;
  let service;

  beforeEach(() => {
    db = {
      get: jest.fn(),
      set: jest.fn(),
    };

    api = {
      fetch: jest.fn(),
    };

    service = new HeadlinesService(db, api);
  });

  test('returns cached headlines if cache exists', async () => {
    db.get.mockResolvedValue(['news1', 'news2']);

    const result = await service.getHeadlines();

    expect(result).toEqual(['news1', 'news2']);
    expect(api.fetch).not.toHaveBeenCalled();
  });

  test('fetches from API if cache missing', async () => {
    db.get.mockResolvedValue(null);
    api.fetch.mockResolvedValue(['fresh news']);

    const result = await service.getHeadlines();

    expect(api.fetch).toHaveBeenCalled();
    expect(db.set).toHaveBeenCalledWith('headlines', ['fresh news']);
    expect(result).toEqual(['fresh news']);
  });

  test('throws if API fails and does not save cache', async () => {
    db.get.mockResolvedValue(null);
    api.fetch.mockRejectedValue(new Error('API failed'));

    await expect(service.getHeadlines()).rejects.toThrow('API failed');

    expect(db.set).not.toHaveBeenCalled();
  });
});