const menu = require('../data/menu');

exports.getMenu = (req, res) => {
  res.json(menu);
};

exports.getDishById = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const allItems = [
    ...menu.mainCourses,
    ...menu.drinks,
    ...menu.snacks,
    ...menu.alcohol
  ];
  const dish = allItems.find(item => item.id === id);
  if (!dish) {
    return res.status(404).json({ error: 'Dish not found' });
  }
  res.json(dish);
}; 