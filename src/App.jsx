import React from 'react';
import './App.css'; // You'll need to create this CSS file


const img1 = './public/assets/pizza.jpg';
const img2 = './public/assets/pizza2.jpg';
const img3 = './public/assets/pizza3.jpg';


const App = () => {
  const featuredPizzas = [
    {
      name: "Margherita Classic",
      description: "Fresh mozzarella, tomato sauce, basil, olive oil",
      price: "$16.99",
      image: img1,
      // popular: true,
    },
    {
      name: "Pepperoni Supreme",
      description: "Pepperoni, mozzarella, tomato sauce, oregano",
      price: "$19.99",
      image: img2,
      popular: true,
    },
    {
      name: "Quattro Stagioni",
      description: "Ham, mushrooms, artichokes, olives, mozzarella",
      price: "$22.99",
      image: img3,
      popular: false,
    },
  ];

  const menuItems = [
    {
      category: "Classic Pizzas",
      items: [
        { name: "Margherita", price: "$16.99", description: "Tomato, mozzarella, basil" },
        { name: "Marinara", price: "$14.99", description: "Tomato, garlic, oregano, olive oil" },
        { name: "Quattro Formaggi", price: "$20.99", description: "Four cheese blend with herbs" },
        { name: "Capricciosa", price: "$21.99", description: "Ham, mushrooms, artichokes, olives" },
      ],
    },
    {
      category: "Specialty Pizzas",
      items: [
        { name: "Truffle Deluxe", price: "$28.99", description: "Truffle oil, wild mushrooms, arugula" },
        { name: "Prosciutto & Fig", price: "$24.99", description: "Prosciutto, fresh figs, goat cheese" },
        { name: "BBQ Chicken", price: "$22.99", description: "BBQ sauce, chicken, red onions, cilantro" },
        { name: "Vegetarian Supreme", price: "$19.99", description: "Bell peppers, mushrooms, olives, onions" },
      ],
    },
  ];

  return (
    <div className="pizza-website">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <div className="logo-icon">🍕</div>
              <h1>Bella Pizza</h1>
            </div>
            <nav className="nav">
              <a href="#home">Home</a>
              <a href="#menu">Menu</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </nav>
            <button className="order-btn">Order Now</button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <h2>Authentic Italian Pizza</h2>
            <p>Made with love, served with passion. Experience the taste of Italy in every bite.</p>
            <div className="hero-buttons">
              <button className="btn-primary">View Menu</button>
              <button className="btn-secondary">
                📞 Call to Order
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pizzas */}
      <section className="featured-pizzas">
        <div className="container">
          <div className="section-header">
            <h3>Featured Pizzas</h3>
            <p>Our most popular creations</p>
          </div>
          <div className="pizza-grid">
            {featuredPizzas.map((pizza, index) => (
              <div key={index} className="pizza-card">
                <div className="pizza-image-container">
                  <img src={pizza.image || "/placeholder.svg"} alt={pizza.name} />
                  {pizza.popular && (
                    <span className="popular-badge">
                      ⭐ Popular
                    </span>
                  )}
                </div>
                <div className="pizza-info">
                  <div className="pizza-header">
                    <h4>{pizza.name}</h4>
                    <span className="price">{pizza.price}</span>
                  </div>
                  <p>{pizza.description}</p>
                  <button className="add-to-cart-btn">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Menu */}
      <section id="menu" className="menu">
        <div className="container">
          <div className="section-header">
            <h3>Our Menu</h3>
            <p>Crafted with the finest ingredients</p>
          </div>
          <div className="menu-grid">
            {menuItems.map((category, categoryIndex) => (
              <div key={categoryIndex} className="menu-category">
                <h4 className="category-title">{category.category}</h4>
                <div className="menu-items">
                  {category.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="menu-item">
                      <div className="item-info">
                        <h5>{item.name}</h5>
                        <p>{item.description}</p>
                      </div>
                      <span className="item-price">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h3>Our Story</h3>
              <p>
                Founded in 1985 by the Rossi family, Bella Pizza has been serving authentic Italian pizza to our
                community for over 35 years. Our recipes have been passed down through generations, ensuring every pizza
                is made with traditional techniques and the finest ingredients.
              </p>
              <p>
                We source our ingredients directly from Italy - from San Marzano tomatoes to authentic
                Parmigiano-Reggiano cheese. Our dough is made fresh daily and aged for 48 hours to achieve the perfect
                texture and flavor.
              </p>
              <div className="stats">
                <div className="stat">
                  <div className="stat-number">35+</div>
                  <div className="stat-label">Years</div>
                </div>
                <div className="stat">
                  <div className="stat-number">50k+</div>
                  <div className="stat-label">Happy Customers</div>
                </div>
                <div className="stat">
                  <div className="stat-number">25</div>
                  <div className="stat-label">Pizza Varieties</div>
                </div>
              </div>
            </div>
            <div className="about-image">
              <img src="./public/assets/pizza-main.jpg" alt="Pizza chef at work" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <h3>Visit Us</h3>
            <p>Come taste the difference</p>
          </div>
          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <h4>Location</h4>
              <p>
                123 Italian Street<br />
                Little Italy, NY 10013
              </p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <h4>Phone</h4>
              <p>
                (555) 123-PIZZA<br />
                (555) 123-7499
              </p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">🕒</div>
              <h4>Hours</h4>
              <p>
                Mon-Thu: 11am-10pm<br />
                Fri-Sat: 11am-11pm<br />
                Sun: 12pm-9pm
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <div className="logo-icon">🍕</div>
                <h4>Bella Pizza</h4>
              </div>
              <p>Authentic Italian pizza made with love and tradition since 1985.</p>
            </div>
            <div className="footer-section">
              <h5>Quick Links</h5>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#menu">Menu</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h5>Services</h5>
              <ul>
                <li>Dine In</li>
                <li>Takeout</li>
                <li>Delivery</li>
                <li>Catering</li>
              </ul>
            </div>
            <div className="footer-section">
              <h5>Follow Us</h5>
              <div className="social-links">
                <a href="#">Facebook</a>
                <a href="#">Instagram</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Bella Pizza. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;