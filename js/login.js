let Email = document.getElementById('email')
let Password = document.getElementById('password')
let logBtn = document.getElementById('login-btn')
let getEmail = localStorage.getItem('Email')
let getPassword = localStorage.getItem('Password')

logBtn.addEventListener("click" , function(){
    if(Email.value ==="" || Password.value ===""){
        alert('please fill data')
    }else{
        if(getEmail && getEmail.trim() === Email.value.trim() && getPassword && getPassword.trim() === Password.value.trim()){
            setTimeout(() => {
                location = "index.html"
            }, 1000);
        }else{
            alert('Email or Password is wrong')
        }
    }
})