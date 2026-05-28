import { useState, useEffect } from 'react'
import { apiService } from './services/api'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import ItemForm from './components/ItemForm'
import ItemList from './components/ItemList'
import './App.css'

function App() {
  const [items, setItems] = useState([])
  const [categoria, setCategoria] = useState("")
  const [itemToEdit, setItemToEdit] = useState(null)

  useEffect(() => {
    fetchData();
  }, [categoria]);

  const fetchData = async () => {
    const data = await apiService.getAll(categoria);
    setItems(data);
  };

  const handleCreate = async (newProduct) => {
    await apiService.create(newProduct);
    fetchData(); // Recargar lista
  };

  const handleDelete = async (id) => {
    if(window.confirm("¿Seguro que deseas eliminar este plato?")) {
      await apiService.delete(id);
      fetchData();
    }
  };

  const handleSave = async (productData) => {
  if (productData.id) {
    await apiService.update(productData.id, productData);
  } else {
    await apiService.create(productData);
  }
  setItemToEdit(null);
  fetchData();
};

  return (
    <div className="container">
      <h1>Akarai Nikkei - Gestión de Menú</h1>
      
      <ItemForm onSave={handleSave} itemToEdit={itemToEdit} onCancel={() => setItemToEdit(null)} />

      <div className="filters">
        <button onClick={() => setCategoria("")}>Todos</button>
        <button onClick={() => setCategoria("Makis")}>Makis 🍣</button>
        <button onClick={() => setCategoria("Alitas")}>Alitas 🍗</button>
      </div>

      <ItemList items={items} onDelete={handleDelete} />
    </div>
  )
}

export default App
