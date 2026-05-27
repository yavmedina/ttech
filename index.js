// index.js - CLI para gestionar productos de FakeStore API
// Uso:
//   npm run start GET products
//   npm run start GET products/<id>
//   npm run start POST products <title> <price> <category>
//   npm run start DELETE products/<id>

const API_URL = 'https://fakestoreapi.com';

// Captura los argumentos ignorando los dos primeros (node y ruta del script)
const [method, resource, ...extraArgs] = process.argv.slice(2);

// Función principal asíncrona
const main = async () => {
  // Validamos que existan al menos método y recurso
  if (!method || !resource) {
    console.log('Comando no reconocido. Uso correcto:');
    console.log('  npm run start GET products');
    console.log('  npm run start GET products/<id>');
    console.log('  npm run start POST products <title> <price> <category>');
    console.log('  npm run start DELETE products/<id>');
    return;
  }

  try {
    switch (method.toUpperCase()) {
      case 'GET': {
        const response = await fetch(`${API_URL}/${resource}`);
        const data = await response.json();
        console.log(data);
        break;
      }

      case 'POST': {
        // Separa el recurso de un posible id (no debería tener, pero por las dudas)
        const [path] = resource.split('/');

        // Destructuring de los argumentos extra
        const [title, price, category] = extraArgs;

        if (!title || !price || !category) {
          console.log('Faltan datos. Uso: npm run start POST products <title> <price> <category>');
          return;
        }

        const newProduct = {
          title,
          price: Number(price),
          category,
        };

        const response = await fetch(`${API_URL}/${path}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newProduct),
        });

        const data = await response.json();
        console.log('Producto creado:', data);
        break;
      }

      case 'DELETE': {
        const response = await fetch(`${API_URL}/${resource}`, {
          method: 'DELETE',
        });
        const data = await response.json();
        console.log('Producto eliminado:', data);
        break;
      }

      default:
        console.log(`Método "${method}" no soportado. Usa GET, POST o DELETE.`);
    }
  } catch (error) {
    console.error('Error al realizar la petición:', error.message);
  }
};

main();