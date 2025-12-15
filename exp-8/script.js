// Base Product class
class Product {
  constructor(name, price, category) {
    this.name = name;
    this.price = price;
    this.category = category;
  }

  getPriceTag() {
    return `$${this.price.toFixed(2)}`;
  }

  render() {
    return `
      <div class="product-card">
        <h3>${this.name}</h3>
        <p class="category">${this.category}</p>
        <p class="price">${this.getPriceTag()}</p>
      </div>
    `;
  }
}

// Inherited class
class ElectronicProduct extends Product {
  constructor(name, price, warrantyYears) {
    super(name, price, "Electronics");
    this.warrantyYears = warrantyYears;
  }

  render() {
    return `
      <div class="product-card electronic">
        <h3>${this.name}</h3>
        <p class="category">${this.category}</p>
        <p class="price">${this.getPriceTag()}</p>
        <p class="extra">Warranty: ${this.warrantyYears} years</p>
      </div>
    `;
  }
}

// Create product objects
const products = [
  new Product("Notebook", 4.99, "Stationery"),
  new Product("Coffee Mug", 9.99, "Kitchen"),
  new ElectronicProduct("Wireless Headphones", 79.99, 2),
  new ElectronicProduct("Smart Watch", 129.99, 1)
];

// Render products
const container = document.getElementById("products");

products.forEach(product => {
  container.innerHTML += product.render();
});

// Theme switcher
document.getElementById("toggleTheme").addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
});
