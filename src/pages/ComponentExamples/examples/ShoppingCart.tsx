import { useReducer } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
}

interface CartItem extends Product {
  quantity: number;
  selected: boolean;
}

type CartAction =
  | { type: 'added'; product: Product }
  | { type: 'toggled'; id: string }
  | { type: 'removed'; id: string };

const cartReducer = (items: CartItem[], action: CartAction): CartItem[] => {
  switch (action.type) {
    case 'added': {
      const { product } = action;
      if (!items.some((item) => item.id === product.id)) {
        return [...items, { ...product, quantity: 1, selected: true }];
      }
      return items.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }
    case 'toggled':
      return items.map((item) =>
        item.id === action.id ? { ...item, selected: !item.selected } : item
      );
    case 'removed':
      return items.filter((item) => item.id !== action.id);
  }
};

const getTotal = (items: CartItem[]): number =>
  items
    .filter((item) => item.selected)
    .reduce((total, item) => total + item.price * item.quantity, 0);

interface ShoppingCartProps {
  products: Product[];
}

const ShoppingCart = ({ products }: ShoppingCartProps) => {
  const [items, dispatch] = useReducer(cartReducer, []);

  return (
    <div>
      <h2>Productos</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} (${product.price})
            <button
              type="button"
              aria-label={`Agregar ${product.name}`}
              onClick={() => dispatch({ type: 'added', product })}
            >
              Agregar
            </button>
          </li>
        ))}
      </ul>

      <h2>Carrito</h2>
      {items.length === 0 && <p>El carrito está vacío.</p>}
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <label>
              <input
                type="checkbox"
                checked={item.selected}
                onChange={() => dispatch({ type: 'toggled', id: item.id })}
              />
              {item.name} × {item.quantity}
            </label>
            <button
              type="button"
              aria-label={`Eliminar ${item.name}`}
              onClick={() => dispatch({ type: 'removed', id: item.id })}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
      <p>Total seleccionado: ${getTotal(items)}</p>
    </div>
  );
};

export default ShoppingCart;
