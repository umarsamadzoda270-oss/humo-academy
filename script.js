let loginInput = document.getElementById('loginInput');
let passwordInput = document.getElementById('passwordInput');
let error = document.getElementById('error');
let btn_forgot = document.getElementById('btn_forgot');


btn_forgot.onclick = ()=> {
    if(loginInput.value == "umarsamadzoda@gmail.com" && passwordInput.value == "umar1234"){
        window.location.href = "khumo.html"
    }
    else{
        error.innerText = "Invalid login or password"
        
    }
}
