import { useState, useEffect } from 'react';

const ItemForm = ({ onSave, itemToEdit, onCancel }) => {
  const [formData, setFormData] = useState({
    nombre: '', descripcion: '', precio: '', categoria: 'Makis'
  });

  useEffect(() => {
    if (itemToEdit) {
      setFormData(itemToEdit);
    } else {
      setFormData({ nombre: '', descripcion: '', precio: '', categoria: 'Makis' });
    }
  }, [itemToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setFormData({ nombre: '', descripcion: '', precio: '', categoria: 'Makis' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{itemToEdit ? 'Editar Plato Nikkei' : 'Agregar Nuevo Plato'}</h3>
      <input type="text" placeholder="Nombre" value={formData.nombre} 
             onChange={e => setFormData({...formData, nombre: e.target.value})} required />
      <textarea placeholder="Descripción" value={formData.descripcion} 
                onChange={e => setFormData({...formData, descripcion: e.target.value})} />
      <input type="number" placeholder="Precio" value={formData.precio} 
             onChange={e => setFormData({...formData, precio: e.target.value})} required />
      <select value={formData.categoria} onChange={e => setFormData({...formData, categoria: e.target.value})}>
        <option value="Makis">Makis 🍣</option>
        <option value="Alitas">Alitas 🍗</option>
        <option value="Promos">Promociones 🍱</option>
      </select>
      <button type="submit">{itemToEdit ? 'Actualizar Cambios' : 'Guardar en Menú'}</button>
      {itemToEdit && <button type="button" onClick={onCancel} style={{background: 'gray'}}>Cancelar</button>}
    </form>
  );
};

export default ItemForm;