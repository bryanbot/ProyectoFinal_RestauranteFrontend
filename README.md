# Akarai Nikkei - Panel de Administración (MVP) 🍣🍗

Este proyecto es una aplicación web Full Stack desarrollada para la gestión del menú de un restaurante de cocina Nikkei. Permite realizar operaciones CRUD completas sobre los productos (Makis, Alitas, Promociones), integrando un frontend reactivo con un backend robusto en Java.

## 🚀 Características
- **CRUD Completo**: Crear, Listar, Editar y Eliminar platos del menú.
- **Filtrado Dinámico**: Clasificación de productos por categorías (Makis, Alitas, Promos) mediante Query Parameters.
- **Interfaz Responsiva**: Diseño adaptativo para escritorio y dispositivos móviles.
- **Consumo de API**: Integración con backend mediante Fetch API.

## 🛠️ Stack Tecnológico
- **Frontend**: React.js con Vite.
- **Backend**: Java 17 + Spring Boot (Spring Data JPA).
- **Base de Datos**: PostgreSQL / H2.
- **Estilos**: CSS3 con metodologías modernas (Grid & Flexbox).

## 📂 Estructura del Proyecto Frontend
```text
src/
├── components/     # Componentes reutilizables (Formulario, Lista, Cards)
├── services/       # Lógica de comunicación con la API (api.js)
├── styles/         # Definiciones de estilos globales y específicos
├── App.jsx         # Orquestador principal de estado y efectos
└── main.jsx        # Punto de entrada de la aplicación
```

## ⚙️ Configuración e Instalación
1. Clonar el repositorio:
```bash
git clone [https://github.com/bryanbot/ProyectoFinal_RestauranteFrontend.git](https://github.com/bryanbot/ProyectoFinal_RestauranteFrontend.git)
```
2. Instalar dependencias:
```bash
npm install
```
3. Configurar variables de entorno:
Crea un archivo `.env.local` en la raíz con la URL de tu API de Java:
4. Fragmento de código
```text
VITE_API_BASE_URL="http://localhost:8080/api/v1"
```
5. Ejecutar el proyecto:
```bash
npm run dev
```

## 📝 Endpoints Consumidos
La aplicación interactúa con los siguientes endpoints del backend:
- `GET /products`: Obtiene todos los productos.
- `GET /products?categoria={cat}`: Filtra productos por categoría.
- `POST /products`: Registra un nuevo plato.
- `PUT /products/{id}`: Actualiza la información de un plato existente.
- `DELETE /products/{id}`: Elimina un registro del menú.
