const db = require('../config/db');

exports.getProductos = (req, res) => {
  db.query('SELECT * FROM productos', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.createProducto = (req, res) => {
  const { nombre, precio, stock } = req.body;

  db.query(
    'INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)',
    [nombre, precio, stock],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Producto creado' });
    }
  );
};