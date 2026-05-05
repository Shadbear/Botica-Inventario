const db = require('../config/db');

exports.registrarVenta = (req, res) => {
  const { producto_id, cantidad } = req.body;

  // 1. Verificar stock actual
  db.query(
    'SELECT * FROM productos WHERE id = ?',
    [producto_id],
    (err, results) => {
      if (err) return res.status(500).json(err);

      const producto = results[0];

      if (!producto) {
        return res.status(404).json({ message: 'Producto no existe' });
      }

      if (producto.stock < cantidad) {
        return res.status(400).json({ message: 'Stock insuficiente' });
      }

      const total = producto.precio * cantidad;

      // 2. Registrar venta
      db.query(
        'INSERT INTO ventas (producto_id, cantidad, total) VALUES (?, ?, ?)',
        [producto_id, cantidad, total],
        (err) => {
          if (err) return res.status(500).json(err);

          // 3. Actualizar stock
          db.query(
            'UPDATE productos SET stock = stock - ? WHERE id = ?',
            [cantidad, producto_id],
            (err) => {
              if (err) return res.status(500).json(err);

              res.json({ message: 'Venta realizada correctamente' });
            }
          );
        }
      );
    }
  );
};