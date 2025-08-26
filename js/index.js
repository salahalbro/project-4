let link1 = document.querySelector('.link-1')
let link2 = document.querySelector('.link-2')
let username = document.getElementById('fname')
let logout = document.getElementById('logout')
let container = document.querySelector('.container')
let searchtype = document.getElementById('searchtype')
let search = document.getElementById('searchinput')
let viewlistDiv = document.getElementById('viewlist')
let counter = document.getElementById('counter')
let viewlist = document.querySelector('.viewlist')
let cart = document.querySelector('.cart')
let totalprice = document.querySelector('.totalprice')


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

let data = [
    {
        id : 1,
        image: "image/1.webp",
        title : "Dream",
        price : 10 ,
        category : "Men",
        qty : 0,
        discount : 8
    },
    {
        id : 2,
        image: "image/2.jpg",
        title : "Nick",
        price : 12,
        category : "Men",
        qty : 0,
        discount : 0
    },
    {
        id : 3,
        image: "image/3.jpeg",
        title : "Sport",
        price : 11,
        category : "Men",
        qty : 0,
        discount : 5
    },
    {
        id : 4,
        image: "image/4.webp",
        title : "Soft",
        price : 14,
        category : "Woman",
        qty : 0,
        discount :22
    },
    {
        id : 5,
        image: "image/5.jpeg",
        title : "Supper soft",
        price : 13,
        category : "Woman",
        qty : 0,
        discount : 7
    },
    {
        id : 6,
        image: "image/6.jpg",
        title : "Hwei",
        price : 10.5,
        category : "Woman",
        qty : 0,
        discount : 0
    },
    {
        id : 7,
        image: "image/7.jpg",
        title : "Shion",
        price : 12,
        category : "kids",
        qty : 0,
        discount : 7
    },
    {
        id : 8,
        image: "image/8.jpg",
        title : "Snafir",
        price : 11.8,
        category : "kids",
        qty : 0,
        discount : 16
    },
    {
        id : 9,
        image: "image/9.webp",
        title : "Banda",
        price : 10.2,
        category : "kids",
        qty : 0,
        discount : 10
    },
]
localStorage.setItem("data", JSON.stringify(data))

function drow(items){
    container.innerHTML = items.map((item) =>{
        return`
        <div class="box">
        <img src="${item.image}" alt="">
        <div class="box-info">
         <h2>${item.title}</h2>
         <p>price: ${item.price}$</p>
         <p>Category : ${item.category}</p>
         <p>Discount : ${item.discount} %</p>
        </div>
        <div class="box-btn">
         <i class="fas fa-heart heart-icon" onclick = addtofavourite(${item.id})></i>
         <button id ="btn-add" onclick = addtocart(${item.id})>Add to cart</button>
        </div>
        </div>
        `
    }).join("")
}

drow(data)

search.addEventListener("input" , () =>{
    let keyword = search.value.toLowerCase().trim()
    let searchBy = searchtype.value
    if(keyword.trim() === ""){
        return(
            drow(data)
        )
    }

    let fltred = data.filter((item) => item[searchBy].toLowerCase().includes(keyword))
    drow(fltred)
})
///////////////////////////////////////////////////////////////////////////////////////////////////////

// loadproducts:
let products = localStorage.getItem("products")? JSON.parse(localStorage.getItem("products")) :[]
// loadfavourite:
let favourite = localStorage.getItem("favourite")? JSON.parse(localStorage.getItem("favourite")) : []
// saveproducts:
function saveproducts(){
    localStorage.setItem("products" , JSON.stringify(products))
}
// savefavourite:
function saveFavourite(){
    localStorage.setItem("favourite" , JSON.stringify(favourite))
}
// renderCart:
function renderCart(){
    viewlistDiv.innerHTML = ""
  products.forEach((item , index) =>{
    viewlistDiv.innerHTML +=`
    <div class = "box-cart">
    <div class = "header">
      <h3>${item.title}</h3>
      <p>price : ${item.price}$</p>
    </div>
    <div class ="footercart">
     <div>
     <button class = "btn-cart" onclick= "increase(${index})">+</button>
     <input class="btn-cart inputcart" type="text" id="qty-${index}" value="${item.qty}"onkeydown="return false">
     <button class = "btn-cart" onclick= "decrease(${index})">-</button>
     </div>
     <div>
     <p> subTotal : <span id="total-${index}">${ Number(item.price)* Number(item.qty)}</span>$</p>
     </div>
    </div>
   </div>
    `
  })
}
// updeteCounter:
function updeteCounter(){
    let totalqty = products.reduce((sum , e) => sum + e.qty , 0)
    counter.innerHTML = totalqty
    counter.style.display = products.length > 0 ? "block" : "none";
}
// updatetotal:
function updatetotal(){
    let total = products.reduce((sum , p)=> sum + (p.price * p.qty) ,0).toLocaleString()
    totalprice.innerHTML = `Total : ${total} $`
}
// addtocart:
function addtocart(id){
    if(!(localStorage.getItem("Fname"))){
        location = "register.html"
        return
    }else{
        let chooesItem = data.find((item) => item.id === id)
        if(! chooesItem) return
        let exiestindex = products.findIndex((p) => p.id === id)
        if(exiestindex !== -1){
            products[exiestindex].qty++
        }else{
            chooesItem.qty = 1
            products.push(chooesItem)
        }
    }
    refreshCart()
}
function addtofavourite(id){
    if(!(localStorage.getItem("Fname"))){
        location = "register.html"
        return
    }else{
        let chooesItem = data.find((item) => item.id === id)
        favourite = [...favourite , chooesItem]
    }
    refreshCart()
}
function increase(index){
    products[index].qty++;
    refreshCart()
}

function decrease(index){
    if(products[index].qty >1){
        products[index].qty--;
    }else{
        products.splice(index, 1);
    }
    refreshCart()
}
// Utilitu:
function refreshCart(){
    saveproducts()
    saveFavourite()
    renderCart()
    updeteCounter()
    updatetotal()
}
// Init;
refreshCart()

cart.addEventListener("click" , function(){
    if(products.length > 0){
        if(viewlist.style.display == "block"){
            viewlist.style.display = "none"
        }else{
            viewlist.style.display = "block"
        }
    }
    if(products.length == 0){
        location = "product.html"
    }
})
