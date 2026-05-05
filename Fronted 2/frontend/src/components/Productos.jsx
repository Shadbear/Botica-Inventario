import { useEffect, useState } from 'react';
import API from '../services/api';

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [productoId, setProductoId] = useState('');
  const [cantidad, setCantidad] = useState('');

  const getProductos = () => {
    API.get('/productos').then(res => setProductos(res.data));
  };

  useEffect(() => {
    getProductos();
  }, []);

  const vender = (e) => {
    e.preventDefault();

    API.post('/ventas', {
      producto_id: productoId,
      cantidad: cantidad
    })
    .then(() => {
      alert('✅ Venta realizada');
      setProductoId('');
      setCantidad('');
      getProductos();
    })
    .catch(err => {
      alert(err.response?.data?.message || 'Error');
    });
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      
      <h1 style={{ color: '#2c3e50' }}>💊 Botica Nova Salud</h1>

      {/* TABLA */}
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        marginBottom: '20px'
      }}>
        <thead>
          <tr style={{ backgroundColor: '#3498db', color: 'white' }}>
            <th style={th}>ID</th>
            <th style={th}>Nombre</th>
            <th style={th}>Precio</th>
            <th style={th}>Stock</th>
          </tr>
        </thead>

        <tbody>
          {productos.map(p => (
            <tr key={p.id} style={{
              backgroundColor: p.stock < 5 ? '#f8d7da' : '#fff'
            }}>
              <td style={td}>{p.id}</td>
              <td style={td}>{p.nombre}</td>
              <td style={td}>S/ {p.precio}</td>
              <td style={{
                ...td,
                color: p.stock < 5 ? 'red' : 'black',
                fontWeight: p.stock < 5 ? 'bold' : 'normal'
              }}>
                {p.stock} {p.stock < 5 && '⚠️'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* FORMULARIO */}
      <h3>Registrar Venta</h3>

      <form onSubmit={vender} style={{
        display: 'flex',
        gap: '10px',
        alignItems: 'center'
      }}>
        <select
          value={productoId}
          onChange={(e) => setProductoId(e.target.value)}
          style={input}
        >
          <option value="">Selecciona producto</option>
          {productos.map(p => (
            <option key={p.id} value={p.id}>
              {p.nombre}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Cantidad"
          value={cantidad}
          onChange={(e) => setCantidad(e.target.value)}
          style={input}
        />

        <button style={button}>
          Vender
        </button>
      </form>
    </div>
  );
}

// ESTILOS
const th = {
  padding: '10px',
  border: '1px solid #ddd'
};

const td = {
  padding: '10px',
  border: '1px solid #ddd',
  textAlign: 'center'
};

const input = {
  padding: '8px',
  borderRadius: '5px',
  border: '1px solid #ccc'
};

const button = {
  padding: '10px 15px',
  backgroundColor: '#27ae60',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer'
};