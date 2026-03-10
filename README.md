# Entrega N°2 - Backend

Servidor desarrollado con Node.js, Express, Handlebars y Socket.IO.

## Funcionalidades

- API de productos
- API de carritos
- Persistencia en archivos JSON
- Vista con Handlebars
- Actualización de productos en tiempo real con WebSockets

## Endpoints

### Productos
GET /api/products  
GET /api/products/:pid  
POST /api/products  
PUT /api/products/:pid  
DELETE /api/products/:pid  

### Carritos
POST /api/carts  
GET /api/carts/:cid  
POST /api/carts/:cid/product/:pid  

## Vistas

/home  
/realtimeproducts