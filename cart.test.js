const { addItem, getItems, clearItems } = require('./cart');

describe('Cart tests', () => {

  beforeEach(() => {
    clearItems();
  });

  afterEach(() => {
    clearItems();
  });

  test('add 1 item -> length should be 1', () => {
    addItem('apple');

    expect(getItems()).toHaveLength(1);
  });

  test('add 2 items -> length should be 2', () => {
    addItem('apple');
    addItem('banana');

    expect(getItems()).toHaveLength(2);
  });
});