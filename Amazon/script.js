let products = [
{emoji:"📱", name:"Smartphone - 128GB", price:12999},
{emoji:"🎧", name:"Wireless Earbuds", price:999},
{emoji:"👗", name:"Pink Kurti - Women", price:799},
{emoji:"👟", name:"Running Shoes", price:1499},
{emoji:"⌚", name:"Smart Watch", price:1999},
{emoji:"🥤", name:"Mixer Grinder", price:2499}
];
let cart = JSON.parse(localStorage.getItem('amazon_cart')||'[]');

function showProducts(list){
let box=document.getElementById('products');
box.innerHTML='';
list.forEach((p,i)=>{
box.innerHTML+=`<div class="product"><div class="emoji">${p.emoji}</div><h3>${p.name}</h3><p>Price: Rs.${p.price}</p><button class="add-btn" onclick="addToCart(${i})">Add to Cart</button><button class="buy-btn2" onclick="buyNow(${i})">Buy Now</button></div>`;
});
updateCount();
}
function searchProduct(){
let q=document.getElementById('search').value.toLowerCase();
let f=products.filter(p=>p.name.toLowerCase().includes(q));
showProducts(f);
}
function addToCart(i){
cart.push(products[i]);
localStorage.setItem('amazon_cart',JSON.stringify(cart));
updateCount();
alert(products[i].name+' added to cart!');
}
function buyNow(i){
cart.push(products[i]);
localStorage.setItem('amazon_cart',JSON.stringify(cart));
updateCount();
showCart();
}
function updateCount(){
document.getElementById('count').innerText=cart.length;
}
function showCart(){
document.getElementById('cartBox').style.display='block';
let box=document.getElementById('cartItems');
let total=0;
if(cart.length==0){box.innerHTML='<p>Cart is empty!</p>';}
else{
box.innerHTML='';
cart.forEach(c=>{total+=c.price; box.innerHTML+=`<p>${c.emoji} ${c.name} - Rs.${c.price}</p>`;});
}
document.getElementById('total').innerText='Total: Rs.'+total;
window.scrollTo(0,document.body.scrollHeight);
}
function hideCart(){
document.getElementById('cartBox').style.display='none';
}
function placeOrder(){
if(cart.length==0){alert('Cart is empty!');return;}
alert('Order Placed Successfully! Thank you!');
cart=[];
localStorage.removeItem('amazon_cart');
updateCount();
showCart();
}
showProducts(products);