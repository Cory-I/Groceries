/**
 * @typedef Item
 * @property {number} id - this item's ID
 * @property {string} name - name of this item
 * @property {number} price - price of this item
 * @property {string} category - the food group this item belongs to
 * @property {number} quantity - number of this item in inventory
 */

/**
 * @type {Item[]}
 * You can use this example array to test your functions.
 */
const INVENTORY = [
  { id: 1, name: "apple", price: 1.75, category: "fruit", quantity: 100 },
  { id: 3, name: "banana", price: 0.25, category: "fruit", quantity: 137 },
  { id: 5, name: "orange", price: 1.0, category: "fruit", quantity: 10 },
  { id: 91, name: "broccoli", price: 3.0, category: "vegetable", quantity: 67 },
  { id: 47, name: "carrots", price: 2.25, category: "vegetable", quantity: 94 },
  { id: 82, name: "milk", price: 5.75, category: "dairy", quantity: 90 },
  { id: 6, name: "cheddar", price: 4.0, category: "dairy", quantity: 63 },
  { id: 101, name: "sourdough", price: 5.5, category: "grains", quantity: 81 },
];

/**
 * @param {Item[]} items
 * @returns {number[]} ids of given items
 */
function getIds(items) {
  const finId = items.map((item) => item.id);
  return finId;
}
getIds(INVENTORY);
/**
 * @param {Item[]} items
 * @returns {string[]} categories of given items
 */
function getCategories(items) {
  const finCategory = items.map((item) => item.category);
  return finCategory;
}
getCategories(INVENTORY);

/**
 * Vendors often use SKUs (Stock Keeping Units) to manage their inventory.
 * SKU formats are not standardized, so for this exercise, we will use the format
 * "[id]#[name]#[name length]"
 *
 * For example, the SKU of `{id: 91, name: "broccoli"}` would be "91#broccoli#8"
 * @param {Item[]} items
 * @returns {string[]} SKUs of given items
 */
function getSkus(items) {
  const finSKU = items.map((item) => {
    const num = item.id;
    const itemName = item.name;
    const secNum = itemName.length;
    return `${num}#${itemName}#${secNum}`;
  });

  return finSKU;
}
getSkus(INVENTORY);

/**
 * @param {Item[]} items
 * @returns {Item[]} all items in the "fruit" category
 */
function getFruits(items) {
  const isFruit = (item) => item.category === "fruit";
  const fruits = items.filter(isFruit);
  return fruits;
}
getFruits(INVENTORY);

/**
 * @param {Item[]} items
 * @param {string} category
 * @returns {Item[]} all items in the given category
 */
function getItemsByCategory(items, category) {
  const categoryChoice = category;
  const rightItems = items.filter((item) => item.category === categoryChoice);
  return rightItems;
}
getItemsByCategory(INVENTORY, "grains");

/**
 * An item is considered "cheap" if its price is $2.50 or less.
 * @param {Item[]} items
 * @returns {Item[]} all cheap items
 */
function getCheapItems(items) {
  const isCheap = (item) => item.price <= 2.5;
  const cheapItems = items.filter(isCheap);
  return cheapItems;
}
getCheapItems(INVENTORY);

/**
 * @param {Item[]} items
 * @returns {number} the total quantity of all items given
 */
function countItems(items) {
  let itemCount = [];
  for (let i = 0; i < items.length; i++) {
    itemCount.push(items[i].quantity);
  }
  const add = (accumulator, current) => accumulator + current;
  const itemFin = itemCount.reduce(add, 0);
  return itemFin;
}
countItems(INVENTORY);

/**
 * @param {Item[]} items
 * @returns {number} the cost of purchasing every single item
 */
/*make into array and then use reduce to add all*/
function getTotalCost(items) {
  let costCount = [];
  for (let i = 0; i < items.length; i++) {
    costCount.push(items[i].price);
  }
  const add = (accumulator, current) => accumulator + current;
  const costFin = costCount.reduce(add, 0);
  return costFin;
}
getTotalCost(INVENTORY);
/**
 * @param {Item[]} items
 * @returns {Item} the item with the highest price
 */
function getMostExpensiveItem(items) {
  const maxPrice = Math.max(...items.map((item) => item.price));

  return items.filter((item) => item.price === maxPrice);
}
getMostExpensiveItem(INVENTORY);

console.log("tEsT");
