let link1 = document.querySelector('.link-1')
let link2 = document.querySelector('.link-2')
let username = document.getElementById('fname')
let logout = document.getElementById('logout')
let favourite = JSON.parse(localStorage.getItem("favourite")) || []
let data = JSON.parse(localStorage.getItem("products"))
let container = document.querySelector('.container')
let counter = document.getElementById('counter') 
let cart = document.querySelector('.cart')
let emptyFav = document.getElementById('empty-cart')
let listFav = document.getElementById('listFav')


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

cart.addEventListener("click" , () => location = "product.html")

function saveFavourite(){
    localStorage.setItem("favourite" , JSON.stringify(favourite))
}
function saveCart(){
    localStorage.setItem("products" , JSON.stringify(data))
}
function renderFavourite(){
    container.innerHTML = favourite.map((item) =>{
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
        <i class="fas fa-trash trash-icon" onclick = remove(${item.id})></i>
         
         <button id ="btn-add" onclick = addtocart(${item.id})>Add to cart</button>
        </div>
        </div>
        `
    }).join("")
}
function checkFav(){
    if(favourite.length > 0){
        emptyFav.style.display = "none"
        listFav.style.display = "block"
    }else{
        emptyFav.style.display = "block"
        listFav.style.display = "none"
    }
}
function remove(id){
    let index = favourite.map((e) => e.id).indexOf(id)
    favourite.splice(index , 1)
    refreshFavourite()
}

function addtocart(id){
    if(!(localStorage.getItem("Fname"))){
        location = "register.html"
        return
    }else{
        let chooesItem = favourite.find((item) => item.id === id)
        if(! chooesItem) return
        let exiestindex = data.findIndex((p) => p.id === id)
        if(exiestindex !== -1){
            data[exiestindex].qty++
        }else{
            chooesItem.qty = 1
            data.push(chooesItem)
        }
    }
    let index = favourite.map((e) => e.id).indexOf(id)
    favourite.splice(index , 1)
    refreshFavourite()
}

function updeteCounter(){
    let totalqty = data.reduce((sum , e) => sum + e.qty , 0)
    counter.innerHTML = totalqty
    counter.style.display = data.length > 0 ? "block" : "none";
}

function refreshFavourite(){
    saveFavourite()
    saveCart()
    renderFavourite()
    updeteCounter()
    checkFav()
}
// Init;
refreshFavourite()