const express = require('express');
const router = express.Router();
const controller = require('../controllers/productoController');

router.get('/', controller.getProductos);
router.post('/', controller.createProducto);

module.exports = router;