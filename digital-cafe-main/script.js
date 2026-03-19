const prices = {
  coffee: 1.25,
  tea: 1.0,
  juice: 1.5,
  water: 0
};

function showPrice(item) {
  if (prices[item] !== undefined) {
    alert(item + " costs $" + prices[item]);
  } else {
    alert("Item not found");
  }
}