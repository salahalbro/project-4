let Fname = document.getElementById('Fname')
let Lname = document.getElementById('Lname')
let Email = document.getElementById('email')
let Password = document.getElementById('password')
let signBtn = document.getElementById('sign-btn')

signBtn.addEventListener("click" , function(){
    if(Fname.value ==="" || Lname.value === "" || Email.value ==="" || Password.value ===""){
        alert('please fill data')
    }else{
        localStorage.setItem('Fname' , Fname.value)
        localStorage.setItem('Lname' , Lname.value)
        localStorage.setItem('Email' , Email.value)
        localStorage.setItem('Password' , Password.value)

        setTimeout(() => {
            location = "login.html"
        }, 1000);
    }
})