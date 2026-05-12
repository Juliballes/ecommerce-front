import React from 'react';
import './CardProductos.css';

// CardProductos recibe el objeto product y children
// Los children se usan para renderizar los badges de envío
const CardProductos = ({ product, children }) => { //funcion flecha
  return (
    <div className="card-producto">
      <div className="producto-imagen-container">
        <img
          src={product.imagenes[0]}
          alt={product.nombre}
          className="producto-imagen"
        />
        <span className="producto-categoria">
          {product.categorias[0].nombre}
        </span>
      </div>

      <div className="producto-info">
        <h3 className="producto-nombre">{product.nombre}</h3>

        {/* descripción del producto */}
        <p className="producto-descripcion">{product.descripcion}</p>

        {/* vendedor */}
        <p className="producto-vendedor">Vendido por: {product.vendedorNombre}</p>

        {/* stock: condicional — muestra cantidad o "Agotado" */}
        <div className="producto-stock">
          <span className={product.stock > 0 ? 'en-stock' : 'sin-stock'}>
            {product.stock > 0 ? `Stock: ${product.stock} unidades` : 'Agotado'}
          </span>
        </div>

        {/* children: badges de entrega gratis y compra internacional */}
        {/* Se renderizan solo si el padre los pasa (condicional en ProductList) */}
        <div className="producto-badges">
          {children}
        </div>

        {/* precio y botón */}
        <div className="producto-footer">
          <span className="producto-precio">${product.precio}</span>
          <button className="btn-agregar" disabled={product.stock === 0}>
            {product.stock > 0 ? 'Agregar al carrito' : 'Sin stock'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardProductos;