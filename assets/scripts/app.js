class Product {
  // title = 'DEFAULT';
  // imageUrl;
  // description;
  // price;

  constructor(title, image, price, desc) {
    this.title = title;
    this.imageUrl = image;
    this.description = desc;
    this.price = price;
  }
}

class ShoppingCart {
  items = [];

  set cartItems(value) {
    this.items = value;
    this.totalOutput.innerHTML = `<h2>Total: \$${this.totalAmount.toFixed(2)} </h2>`;
  }

  get totalAmount() {
    /*  //Same
    const sum = this.items.reduce((prevValue, curItem) => {
      return prevValue + curItem.price;
    }, 0);
    */
    const sum = this.items.reduce((prevValue, curItem) => prevValue + curItem.price, 0);
    return sum;
  }

  addProduct(product) {
    const updatedItems = [...this.items];
    updatedItems.push(product);
    this.cartItems = updatedItems;
  }

  render() {
    const cartEl = document.createElement('section');
    cartEl.innerHTML = `
      <h2>Total: \$${0} </h2>
      <button>Order Now!</button>
    `;
    this.totalOutput = cartEl.querySelector('h2');
    cartEl.className = 'cart';
    return cartEl;
  }
}

class ProductItem {
  constructor(product) {
    this.product = product;
  }

  addToCart() {
    // console.log('Adding product to cart...');
    // console.log(this.product);

    App.addProductToCart(this.product); //static Method
  }

  render() {
    const prodEl = document.createElement('li');
    prodEl.className = 'product-item';

    prodEl.innerHTML = `
        <div>
        <img src="${this.product.imageUrl}" alt="${this.product.title}">
          <div class="product-item__content">
            <h2>${this.product.title}</h2>
            <h3>\$${this.product.price}</h3> 
            <p>\$${this.product.description}</p>
            <button>Add to Cart</button>
          </div>
        </div>
      `;

    const addCartButton = prodEl.querySelector('button');
    addCartButton.addEventListener('click', this.addToCart.bind(this));

    return prodEl;
  }
}

class ProductList {
  products = [
    new Product('A Pillow', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShZieT855g2gQKMIZFB_roAxK9c701GU2sGw&s', 19.99, 'A soft pillow!'),
    new Product('A Carpet', 'https://m.media-amazon.com/images/I/9180MtR7c7L._AC_SL1500_.jpg', 99.99, 'A carpet which you might like!'),
  ];

  constructor() {}

  render() {
    const prodList = document.createElement('ul');
    prodList.className = 'product-list';

    for (const prod of this.products) {
      const productItem = new ProductItem(prod);
      const prodEl = productItem.render();
      prodList.append(prodEl);
    }
    return prodList;
  }
}

class Shop {
  render() {
    const renderHook = document.getElementById('app');

    this.cart = new ShoppingCart();
    const cartEl = this.cart.render();

    const productList = new ProductList();
    const prodListEl = productList.render();

    renderHook.append(cartEl);
    renderHook.append(prodListEl);
  }
}

class App {
  static cart;

  static init() {
    const shop = new Shop();
    shop.render(); //SWAP
    this.cart = shop.cart; //SWAP
  }

  static addProductToCart(product) {
    this.cart.addProduct(product);
  }
}

App.init();
