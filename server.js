const express = require('express');
const app = express();

app.use(express.json());

// In-memory storage
let products = [];
let nextId = 1;

// Create
app.post('/products', (req, res) => {
  const { name, price, description, quantity } = req.body;
    const product = { id: nextId++, name, price, description, quantity };
      products.push(product);
        res.status(201).json(product);
        });

        // Get all
        app.get('/products', (req, res) => {
          res.json(products);
          });

          // Get by ID
          app.get('/products/:id', (req, res) => {
            const product = products.find(p => p.id === Number(req.params.id));
              if (!product) return res.status(404).json({ message: 'Product not found' });
                res.json(product);
                });

                // Update
                app.put('/products/:id', (req, res) => {
                  const product = products.find(p => p.id === Number(req.params.id));
                    if (!product) return res.status(404).json({ message: 'Product not found' });

                      const { name, price, description, quantity } = req.body;
                        if (name !== undefined) product.name = name;
                          if (price !== undefined) product.price = price;
                            if (description !== undefined) product.description = description;
                              if (quantity !== undefined) product.quantity = quantity;

                                res.json(product);
                                });

                                // Delete
                                app.delete('/products/:id', (req, res) => {
                                  const index = products.findIndex(p => p.id === Number(req.params.id));
                                    if (index === -1) return res.status(404).json({ message: 'Product not found' });

                                      const [deleted] = products.splice(index, 1);
                                        res.json({ message: 'Product deleted', product: deleted });
                                        });

                                        const PORT = 3000;
                                        app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));