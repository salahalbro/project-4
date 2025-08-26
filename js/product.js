let link1 = document.querySelector('.link-1')
let link2 = document.querySelector('.link-2')
let username = document.getElementById('fname')
let logout = document.getElementById('logout')
let container = document.querySelector('.productCart')
let data = JSON.parse(localStorage.getItem("products")) ||[]
let counter = document.getElementById('counter') 
let countproducts = document.getElementById('countproducts')
let billprice = document.getElementById('billprice')
let Discount = document.getElementById('Discount')
let billTotal = document.getElementById('billtotal')
let ShippingCost = document.getElementById('Shipping')
let kilometre = document.getElementById('km')
let dilveryBtn = document.getElementById('dilvery-btn')
let Shippingform = document.getElementById('Shippingform')
let pikupBtn = document.getElementById('pikup')
let pickupList = document.getElementById('pickup-list')
let emptyCard = document.getElementById('empty-cart')
let itemCard = document.getElementById('item-card')


if(localStorage.getItem("Fname")){
    link1.style.display = "none"
    link2.style.display = "flex"
    username.innerHTML = localStorage.getItem("Fname")
}
logout.addEventListener("click" , function(){
    localStorage.clear()
    setTimeout(() => {
        location = "register.html"
    }, 500);
})

function saveproducts(){
    localStorage.setItem("products" , JSON.stringify(data))
}
function renderCart(){
container.innerHTML = ""
    data.forEach((item , index) =>{
    container.innerHTML +=`
    <div class="box box-product">
    <img src="${item.image}" alt="">
    <div class="box-info product-info">
     <h2>${item.title}</h2>
     <p>price: ${item.price}$</p>
     <p>Category : ${item.category}</p>
     <p>Discount : ${item.discount} %</p>
     <div>
      <button class = "btn-cart" onclick= "increase(${index})">+</button>
      <input class="btn-cart inputcart" type="text" id="qty-${index}" value="${item.qty}"onkeydown="return false">
      <button class = "btn-cart" onclick= "decrease(${index})">-</button>
     </div>
      <div>
      <button class="product-btn" onclick = remove(${item.id})>Remove from Cart
      <i class="fas fa-trash"></i>
      </button>
     </div>
    </div>
    </div>
 `
})}
        
function checkCart(){
    if(data.length > 0){
        emptyCard.style.display = "none"
        itemCard.style.display = "block"
    }else{
        emptyCard.style.display = "block"
        itemCard.style.display = "none"
    }
}
function updeteCounter(){
    let totalqty = data.reduce((sum , e) => sum + e.qty , 0)
    counter.innerHTML = totalqty
    countproducts.innerHTML = totalqty
    counter.style.display = data.length > 0 ? "block" : "none";
    if(totalqty == 0){
        kilometre.value = ""
        totalshipping = 0
        localStorage.removeItem("km")
    }
}
function increase(index){
    data[index].qty++;
    refreshCart()
}
function decrease(index){
    if(data[index].qty >1){
        data[index].qty--;
    }else{
        data.splice(index, 1);
    }
    refreshCart()
}
function remove(id){
    let index = data.map((e) => e.id).indexOf(id)
    data.splice(index , 1)
    refreshCart()
}

let totalshipping = 0
let costperKm = 0.07
kilometre.addEventListener("change", () => {
    let km = kilometre.value.trim();
    if (km !== "") {
        totalshipping = parseFloat(km) * costperKm;
        localStorage.setItem("km", km); 
    } else {
        totalshipping = 0;
        localStorage.removeItem("km"); 
    }
    refreshCart()
});


window.addEventListener("load", () => {
    let saveKm = localStorage.getItem("km");
    if (saveKm) {
        kilometre.value = saveKm;
        totalshipping = parseFloat(saveKm) * costperKm;
    } else {
        totalshipping = 0;
    }
    refreshCart()
});

function bill(){
    let totalprice = 0
    let totaldiscount = 0
    data.map((p) =>{
        let subTotal = p.price * p.qty
        let discountMount = (subTotal * p.discount)/100
        totalprice += subTotal
        totaldiscount += discountMount
    })
    
    let total = totalprice -  totaldiscount + totalshipping
       
    billprice.innerHTML = `${totalprice} $` 
    Discount.innerHTML = `${totaldiscount.toFixed(1)} $`
    ShippingCost.innerHTML = `${totalshipping.toFixed(1)} $`
    billTotal.innerHTML = `${total.toFixed(1)} $`
}
// Utilitu:
function refreshCart(){
    saveproducts()
    renderCart()
    updeteCounter()
    bill()
    checkCart()
}
// Init;
refreshCart()

dilveryBtn.addEventListener("click" , () =>{
  if(data.length >0){
    Shippingform.classList.toggle("show")
    pickupList.classList.remove("show")
  }
})

pikupBtn.addEventListener("click" , () =>{
    Shippingform.classList.remove("show")
    pickupList.classList.toggle("show")
})


