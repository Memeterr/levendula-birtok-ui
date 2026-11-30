const storageKey = "szarvasi-levendula-birtok-cart";

export function addToCart(product) {
  const newProduct = {
    id: product.id,
    name: product.name,
    price: product.price,
    quantityInCart: 1,
    priceSum: product.price,
    imgUrl: product.img,
  };
  if (localStorage.getItem(storageKey) === null) {
    localStorage.setItem(storageKey, JSON.stringify([newProduct]));
    return;
  }
  let cart = JSON.parse(localStorage.getItem(storageKey));

  let productInCart = cart.find((element) => element.id === newProduct.id);
  if (productInCart === undefined) {
    cart.push(newProduct);
    localStorage.setItem(storageKey, JSON.stringify(cart));
  } else {
    let productIndex = cart.indexOf(productInCart);
    productInCart.priceSum += newProduct.price;
    productInCart.quantityInCart++;
    cart[productIndex] = productInCart;
    localStorage.setItem(storageKey, JSON.stringify(cart));
  }
}

export function deleteItemFromCart(id) {
  if (localStorage.getItem(storageKey) === null) {
    return;
  }
  let cart = JSON.parse(localStorage.getItem(storageKey));
  const product = cart.find((element) => element.id === id);
  const productIndex = cart.indexOf(product);

  if (productIndex > -1) {
    cart.splice(productIndex, 1);
  }
  localStorage.setItem(storageKey, JSON.stringify(cart));
}

export function increaseItemQuantityInCart(product) {
  if (localStorage.getItem(storageKey) === null) {
    return;
  }
  let cart = JSON.parse(localStorage.getItem(storageKey));
  const productInCart = cart.find((element) => element.id === product.id);
  const productIndex = cart.indexOf(productInCart);
  productInCart.priceSum += product.price;
  productInCart.quantityInCart++;
  cart[productIndex] = productInCart;
  localStorage.setItem(storageKey, JSON.stringify(cart));
}

export function decreaseItemQuantityInCart(product) {
  if (localStorage.getItem(storageKey) === null) {
    return;
  }
  let cart = JSON.parse(localStorage.getItem(storageKey));
  const productInCart = cart.find((element) => element.id === product.id);
  const productIndex = cart.indexOf(productInCart);
  productInCart.priceSum -= product.price;
  productInCart.quantityInCart--;
  cart[productIndex] = productInCart;

  if (productInCart.quantityInCart < 1) {
    deleteItemFromCart(product.id);
  } else {
    localStorage.setItem(storageKey, JSON.stringify(cart));
  }
}

export function canBuyMore(product) {
  // A saved cart can contain products that are no longer on sale.
  if (!product) {
    return false;
  }
  if (typeof window !== "undefined") {
    if (
      localStorage.getItem(storageKey) === null ||
      localStorage.getItem(storageKey).length < 1
    ) {
      return true;
    }

    const cart = JSON.parse(localStorage.getItem(storageKey));
    const productInCart = cart.find((element) => element.id === product.id);
    if (productInCart === undefined) {
      return true;
    } else if (productInCart.quantityInCart < product.quantity) {
      return true;
    }
    return false;
  }
  return false;
}

export function getCartProductQuantitySum() {
  return JSON.parse(localStorage.getItem(storageKey)) !== null
    ? JSON.parse(localStorage.getItem(storageKey))
        .map((item) => item.quantityInCart)
        .reduce((partialSum, a) => partialSum + a, 0)
    : 0;
}

export function getCartProductPriceSum() {
  return JSON.parse(localStorage.getItem(storageKey)) !== null
    ? JSON.parse(localStorage.getItem(storageKey))
        .map((item) => item.priceSum)
        .reduce((partialSum, a) => partialSum + a, 0)
    : 0;
}

export function clearCart() {
  localStorage.setItem(storageKey, JSON.stringify([]));
}

export function getCartProductDetails() {
  return JSON.parse(localStorage.getItem(storageKey));
}
