let items = [];

const addItem = (item) => items.push(item);
const getItems = () => items;
const clearItems = () => {
  items = [];
};

module.exports = { addItem, getItems, clearItems };