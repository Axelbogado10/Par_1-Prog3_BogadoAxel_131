
const products = [
    { id: 1, name: "anana", image:"/img/anana.jpg", price: 50,},
    { id: 2, name: "arandano", image: "/img/arandano.jpg",  price: 35, },
    { id: 3, name: "banana", image: "/img/banana.jpg",  price: 150,},
    { id: 4, name: "frambuesa", image: "/img/frambuesa.png",  price: 250,},
    { id: 5, name: "frutilla", image: "/img/frutilla.jpg",  price: 20,},
    { id: 6, name: "kiwi", image: "/img/kiwi.jpg",  price: 120,},
    { id: 7, name: "mandarina", image: "/img/mandarina.jpg",  price: 60,},
    { id: 8, name: "manzana", image: "/img/manzana.jpg",  price: 75,},
    { id: 9, name: "naranja", image: "/img/naranja.jpg",  price: 400,},
    { id: 10, name: "pera", image: "/img/pera.jpg",  price: 45, },
    { id: 11, name: "pomelo-amarillo", image: "/img/pomelo-amarillo.jpg",  price: 45,},
    { id: 12, name: "pomelo-rojo", image: "/img/pomelo-rojo.jpg",  price: 45,},
    { id: 13, name: "sandia", image: "/img/sandia.jpg",  price: 45,},
];

//ACLARO ALGO ANTES DE TODO, el codigo lo hice en mayoria en ingles pero la foto al estar en spanish cambie algunas cosas para que quede en español.

//recibimos elementos del html
const productList = document.getElementById("product-list");
const filterInput = document.getElementById("filter-input");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const userName = document.getElementById("user-name");
const counterCart = document.getElementById("counter")
const student = {name: "Axel", surName: "Bogado" };

//init...inica todo.. :p
function init(){
    printStudent();
    renderProducts(products);
    renderCart();
}

//funcion para mostrar los datos del usuario guardado en el array student
function printStudent() {
  userName.textContent = `${student.name} ${student.surName}`;
  console.log(student);
}


//ya si quieren los comentarios en ingles me piden un monton jasjdajsd
//obtiene el carrito del localstorage o crea un array vacio si no hay nada cargado
let cart = JSON.parse(localStorage.getItem("cart")) || [];

//flitra los productos en base al texto ingresado en el input de busqueda de productos, y renderiza los productos en base al filtro hecho.
filterInput.addEventListener("input", () => {
    const text = filterInput.value.toLowerCase();
    const filtered = products.filter((p) => p.name.toLowerCase().includes(text));
    renderProducts(filtered);
});

//funcion encargada de agregar productos al carrito, comparando el id y luego lo agrega al array carrt, renderiza el carrito y settea 
//el localstorage con el carrito actualizado
function addToCart(id){
    const product = products.find((p) => p.id === id );
    cart.push(product);
    renderCart();
    localStorage.setItem("cart", JSON.stringify(cart));
}

//funcion encargada de renderizar el carrito, se encarga de mostrar el total de los productos, y recorre el array carrito para generar
//informacion del producto agregado y da la opcion de eliminar el producto del carrito, tambien esta la opcion de borrar el carrito entero
//muestra ademas el total de todos los productos y ADEMAS muestra los productos que hay en el carrito en el header
function renderCart(){
    let total = 0;
    cartItems.innerHTML = "";
    cart.forEach((itemCart, idx) => {
        total += itemCart.price;
        cartItems.innerHTML +=  `
        <li class="product-item">${itemCart.name} - Precio: $${itemCart.price} <button onclick="eraseCart(${idx})">Eliminar</button> </li>
        `;
    });
    cartItems.innerHTML +=`<button class="Delete-cart" onclick="DeleteCart()">Borrar Todo</button>`;
    cartTotal.textContent = total.toFixed(2);
    localStorage.setItem("cart", JSON.stringify(cart));
    counterCart.innerHTML =` carrito: ${cart.length} productos`
};

//funcion creada para renderizar los productos del array products, recorre el array y les crea una tarjetra para cada producto mas el boton para
//agregarlo en el carrito
function renderProducts(products){
productList.innerHTML = "";
products.forEach(product => {
    productList.innerHTML += `
<div class="product">
<img src="${product.image}" alt="image of the product ${product.name}"/>
<h3>${product.name}</h3>
<p>precio:$${product.price}</p>
<button onclick="addToCart(${product.id})">agregar al carrito</button>
</div>    
    `;
});
}

//funcion para eliminar productos del carrito
function eraseCart(i){
    cart.splice(i,1);
    renderCart();
};

//funcion para eliminar TODOS los productos del carrito
function DeleteCart(){
    cart.splice(0,13);
    renderCart();
}


init();
//never gonna give you uppppp, never gonna let you down. :P 