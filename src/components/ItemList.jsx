const ItemList = ({ items, onDelete }) => {
  return (
    <div className="grid-products">
      {items.map((product) => (
        <div key={product.id} className="card-maki">
          <h4>{product.nombre}</h4>
          <p>{product.descripcion}</p>
          <span className="price">S/ {Number(product.precio).toFixed(2)}</span>
          <small>Categoría: {product.categoria}</small>
          <div style={{marginTop: '10px', display: 'flex', gap: '5px'}}>
            <button onClick={() => onEdit(product)} style={{background: 'orange'}}>Editar</button>
            <button onClick={() => onDelete(product.id)} style={{background: 'red'}}>Eliminar</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemList;