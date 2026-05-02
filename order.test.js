jest.mock('./pricing', () => ({
  getDiscount: jest.fn(),
}));

const { getDiscount } = require('./pricing');
const { calculatePrice } = require('./order');

describe('calculatePrice', () => {
  test('should apply mocked discount', () => {
    getDiscount.mockReturnValue(0.5);

    const result = calculatePrice(100);

    expect(result).toBe(50);
    expect(getDiscount).toHaveBeenCalled();
  });
});