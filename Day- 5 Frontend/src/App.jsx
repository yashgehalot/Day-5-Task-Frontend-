import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

import MyNavbar from './Components/MyNavbar';
import Home from './Components/Home';
import Footer from './Components/Footer';
import AddItem from './Components/Add Item';
import About from './Components/About'; // You imported it here...

function App() {
  // 1. Navigation State
  const [activePage, setActivePage] = useState("home");

  // 2. Data State
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("expenseData");
    return saved ? JSON.parse(saved) : [];
  });

  // 3. Save to Local Storage
  useEffect(() => {
    localStorage.setItem("expenseData", JSON.stringify(items));
  }, [items]);

  // --- Handlers ---
  const handleAddItem = (newItem) => {
    setItems([...items, newItem]);
  };

  const handleDeleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleClearAll = () => {
    if (window.confirm('Delete all items?')) {
      setItems([]);
    }
  };

  // --- Render Section ---
  const renderSection = () => {
    switch (activePage) {
      case "home":
        return <Home />;
      
      case "project":
        return (
          <AddItem 
            items={items} 
            onAdd={handleAddItem} 
            onDelete={handleDeleteItem} 
            onClear={handleClearAll}
          />
        );
      
      // FIX IS HERE: Use the <About /> component instead of the <div>
      case "about":
        return <About />;
      
      default:
        return <Home />;
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <MyNavbar onNavClick={setActivePage} />

      <main className="flex-grow-1">
        {renderSection()}
      </main>

      <Footer />
    </div>
  );
}

export default App;