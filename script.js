function entrar(){
    let user = document.getElementById("login")
    let password = document.getElementById("senha")
    const usuario = "duda"
    const senha = 2025

    if(user.value == usuario && password.value == senha){
        window.location.replace("Passou.html")
    }
    else {
        alert("Usuário incorreto")
    }
} 
