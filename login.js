document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // Akaun admin (boleh tukar)
    let adminUser = "admin";
    let adminPass = "umicare123";

    if(username === adminUser && password === adminPass){
        localStorage.setItem("adminLoggedIn", "true");
        window.location.href = "admin.html";
    } else {
        document.getElementById("errorMsg").innerText = "Username atau password salah!";
    }
});
