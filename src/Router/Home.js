import React, { useState } from 'react';
import { Grid, Button, MenuItem, Select, InputLabel, FormControl } from '@mui/material';
import './home.css'; // For custom styling

const Header = () => {
  const [selected, setSelected] = useState('');
  const [selectedMenuItem, setSelectedMenuItem] = useState('');
  const [orderItems, setOrderItems] = useState([]); // State to store order items

  const handleClick = (food) => {
    setSelected(food);
    setSelectedMenuItem(''); 
  };

  const handleMenuItemClick = (item) => {
    setSelectedMenuItem(item.name);
    
    const existingItem = orderItems.find((orderItem) => orderItem.name === item.name);
    if (existingItem) {
      // Update quantity and total if item exists
      setOrderItems((prevItems) =>
        prevItems.map((orderItem) =>
          orderItem.name === item.name
            ? { ...orderItem, quantity: orderItem.quantity + 1, total: (orderItem.quantity + 1) * item.price }
            : orderItem
        )
      );
    } else {
      // Add item to order if it does not exist
      setOrderItems((prevItems) => [
        ...prevItems,
        { name: item.name, price: item.price, quantity: 1, total: item.price },
      ]);
    }
  };

  const handleIncreaseQuantity = (name) => {
    setOrderItems((prevItems) =>
      prevItems.map((item) =>
        item.name === name
          ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.price }
          : item
      )
    );
  };

  const handleDecreaseQuantity = (name) => {
    setOrderItems((prevItems) =>
      prevItems
        .map((item) =>
          item.name === name && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1, total: (item.quantity - 1) * item.price }
            : item
        )
        .filter((item) => item.quantity > 0) // Remove item if quantity is zero
    );
  };

  const grandTotal = orderItems.reduce((sum, item) => sum + item.total, 0);

  const menuItems = {
    Chicken: [
      { name: 'Chicken Biriyani', price: 250 },
      { name: 'Chicken Lollipop', price: 100 },
      { name: 'Chicken Kulambu', price: 250 },
      { name: 'Chicken 65', price: 250 },
      { name: 'Chicken Fry', price: 100 },
      { name: 'Chicken Kebab', price: 100 },
    ],
    Mutton: [
      { name: 'Mutton Biriyani', price: 250 },
      { name: 'Mutton Chukka', price: 100 },
      { name: 'Mutton Kulambu', price: 250 },
      { name: 'Mutton Curry', price: 250 },
      { name: 'Mutton Kola', price: 100 },
      { name: 'Mutton Keema', price: 100 },
    ],
    Fish: [
      { name: 'Fish Fry', price: 100 },
      { name: 'Fish Gravy', price: 250 },
      { name: 'Fish Finger', price: 360 },
      { name: 'Fish 65', price: 360 },
      { name: 'Fish Varuval', price: 160 },
      { name: 'Vanjuram Fish', price: 460 },
    ],
  };

  return (
    <div>
      <div className="header-container">
        <Grid container alignItems="center" spacing={2}>
          <Grid item xs={2}>
            <span className="header-text">Bill No. : SSS/00001</span>
          </Grid>
          <Grid item xs={0}>
            <div className="header-divider" />
          </Grid>
          <Grid item xs={2}>
            <span className="header-text">Date : 07/10/2024</span>
          </Grid>
          <Grid item xs={0}>
            <div className="header-divider" />
          </Grid>
          <Grid item xs={2}>
            <span className="header-text">Table : Table 1 / Non Ac</span>
          </Grid>
          <Grid item xs={0}>
            <div className="header-divider" />
          </Grid>
          <Grid item xs={3}>
            <FormControl fullWidth variant="outlined">
              <InputLabel style={{ color: 'white' }}>Waiter Name</InputLabel>
              <Select label="Waiter Name" defaultValue="">
                <MenuItem value="">
                  <em>Select Waiter</em>
                </MenuItem>
                <MenuItem value={1}>Waiter 1</MenuItem>
                <MenuItem value={2}>Waiter 2</MenuItem>
                <MenuItem value={3}>Waiter 3</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={0}>
            <div className="header-divider" />
          </Grid>
          <Grid item xs={2}>
            <Button
              variant="text"
              sx={{
                color: 'white',
                textDecoration: 'underline',
                padding: 0,
                margin: 0,
                background: 'none',
                border: 'none',
                textAlign: 'center',
              }}
            >
              Show Customer details
            </Button>
          </Grid>
        </Grid>
      </div>
      <div className="container">
        <div className="buttons">
          <button
            className={`button ${selected === 'Chicken' ? 'selected' : ''}`}
            onClick={() => handleClick('Chicken')}
          >
            Chicken
          </button>
          <button
            className={`button ${selected === 'Mutton' ? 'selected' : ''}`}
            onClick={() => handleClick('Mutton')}
          >
            Mutton
          </button>
          <button
            className={`button ${selected === 'Fish' ? 'selected' : ''}`}
            onClick={() => handleClick('Fish')}
          >
            Fish
          </button>
        </div>

        <div className="food-divider" />
        {selected && (
          <div className="menu">
            {menuItems[selected].map((item, index) => (
              <button
                key={index}
                className={`menu-item ${selectedMenuItem === item.name ? 'selected' : ''}`}
                onClick={() => handleMenuItemClick(item)}
              >
                {item.name} - ₹{item.price}
              </button>
            ))}
          </div>
        )}

        <div className="food-divider" />
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {orderItems.map((orderItem, index) => (
              <tr key={index}>
                <td>{orderItem.name}</td>
                <td>₹{orderItem.price}</td>
                <td>
                  <button onClick={() => handleDecreaseQuantity(orderItem.name)}>-</button>
                  {orderItem.quantity}
                  <button onClick={() => handleIncreaseQuantity(orderItem.name)}>+</button>
                </td>
                <td>₹{orderItem.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {/* Display the grand total */}
        <div className="total-amount">
          <h3>Grand Total: ₹{grandTotal}</h3>
        </div>
      </div>
    </div>
  );
};

export default Header;
