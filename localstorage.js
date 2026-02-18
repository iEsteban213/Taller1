console.log("JS funcionando");

// ================= REGISTRO =================
document.getElementById("formRegistro").addEventListener("submit", function (e) {
    e.preventDefault();
    const user = document.getElementById("inputUserReg").value.trim();
    const pass = document.getElementById("inputPasswordReg").value;
    const confirm = document.getElementById("inputConfirmPassword").value;

    if(pass !== confirm){
        alert("Las contraseñas no coinciden ❌");
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    if(usuarios.find(u => u.user === user)){
        alert("El usuario ya existe ❌");
        return;
    }

    usuarios.push({ user, pass });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    alert("Registro exitoso ✅");
    document.getElementById("login-tab").click();
});

// ================= LOGIN =================
document.getElementById("formLogin").addEventListener("submit", function(e){
    e.preventDefault();
    const user = document.getElementById("inputUser").value.trim();
    const pass = document.getElementById("inputPassword").value;

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const encontrado = usuarios.find(u => u.user === user && u.pass === pass);

    if(!encontrado){
        alert("Usuario o contraseña incorrectos ❌");
        return;
    }

    localStorage.setItem("usuarioLogueado", JSON.stringify(encontrado));
    mostrarMain();
});

// ================= LOGOUT =================
const btnLogout = document.getElementById("btnLogout");
btnLogout.addEventListener("click", () => {
    localStorage.removeItem("usuarioLogueado");
    location.reload();
});

// ================= PELÍCULAS =================
const peliculasBase = [
    // --- 6 NUEVAS ---
    { titulo: "El Padrino", genero: "Drama", director: "Francis Ford Coppola", ano: 1972, calificacion: 9.2, descripcion: "La historia de la familia mafiosa Corleone y su lucha por el poder.", imagen: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLorgD1p0jCSP.jpg" },
    { titulo: "Avengers: Endgame", genero: "Acción", director: "Anthony y Joe Russo", ano: 2019, calificacion: 8.4, descripcion: "Los Vengadores se unen para revertir el daño causado por Thanos.", imagen: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg" },
    { titulo: "El Señor de los Anillos: El Retorno del Rey", genero: "Acción", director: "Peter Jackson", ano: 2003, calificacion: 8.9, descripcion: "La batalla final para salvar la Tierra Media del dominio de Sauron.", imagen: "https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg" },
    { titulo: "Parasite", genero: "Drama", director: "Bong Joon-ho", ano: 2019, calificacion: 8.5, descripcion: "Una familia pobre se infiltra en la vida de una adinerada con consecuencias inesperadas.", imagen: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg" },
    { titulo: "Alien", genero: "Terror", director: "Ridley Scott", ano: 1979, calificacion: 8.4, descripcion: "La tripulación de una nave espacial se enfrenta a una criatura alienígena mortal.", imagen: "https://image.tmdb.org/t/p/w500/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg" },
    { titulo: "Dune: Parte Uno", genero: "Ciencia Ficción", director: "Denis Villeneuve", ano: 2021, calificacion: 8.0, descripcion: "Un joven noble viaja al planeta más peligroso del universo para asegurar el futuro de su familia.", imagen: "https://image.tmdb.org/t/p/w500/d5NXSklpcvkmVBInP0zdRB5YWIT.jpg" },

    // --- 6 ORIGINALES ---
    { titulo: "Matrix", genero: "Acción", director: "Lana Wachowski", ano: 1999, calificacion: 8.7, descripcion: "Un hacker descubre la realidad virtual que controla el mundo.", imagen: "https://image.tmdb.org/t/p/w500/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg" },
    { titulo: "Inception", genero: "Ciencia Ficción", director: "Christopher Nolan", ano: 2010, calificacion: 8.8, descripcion: "Un ladrón roba secretos a través de los sueños.", imagen: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg" },
    { titulo: "Joker", genero: "Drama", director: "Todd Phillips", ano: 2019, calificacion: 8.5, descripcion: "La historia de origen del villano más icónico.", imagen: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg" },
    { titulo: "Interstellar", genero: "Ciencia Ficción", director: "Christopher Nolan", ano: 2014, calificacion: 8.6, descripcion: "Exploración espacial para salvar la humanidad.", imagen: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg" },
    { titulo: "Mad Max: Fury Road", genero: "Acción", director: "George Miller", ano: 2015, calificacion: 8.1, descripcion: "En un mundo post-apocalíptico, Max ayuda a escapar a un grupo de mujeres.", imagen: "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg" },
    { titulo: "Forrest Gump", genero: "Drama", director: "Robert Zemeckis", ano: 1994, calificacion: 8.8, descripcion: "La vida extraordinaria de un hombre común.", imagen: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg" },
];

// Actualiza el localStorage si tiene menos películas que peliculasBase
const guardadas = JSON.parse(localStorage.getItem("peliculas")) || [];
if (guardadas.length < peliculasBase.length) {
    localStorage.setItem("peliculas", JSON.stringify(peliculasBase));
}

let peliculas = JSON.parse(localStorage.getItem("peliculas"));

// ================= ELEMENTOS =================
const gridPeliculas = document.getElementById("gridPeliculas");
const selectGenero = document.getElementById("selectGenero");
const inputBuscar = document.getElementById("inputBuscar");

// ================= FUNCIONES =================
const normalizar = texto => texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function mostrarPeliculas(lista){
    gridPeliculas.innerHTML = "";
    if(lista.length === 0){
        gridPeliculas.innerHTML = `<div class="col-12 text-center text-muted">No se encontraron películas</div>`;
        return;
    }

    lista.forEach(p => {
        gridPeliculas.innerHTML += `
        <div class="col-md-3 mb-4">
            <div class="card bg-dark text-white h-100 shadow-sm">
                <img src="${p.imagen}" class="card-img-top rounded" style="height:300px; object-fit:cover;">
                <div class="card-body text-center">
                    <h6>${p.titulo}</h6>
                    <small>${p.genero}</small>
                    <p>⭐ ${p.calificacion}</p>
                </div>
            </div>
        </div>`;
    });
}

function aplicarFiltros(){
    const texto = normalizar(inputBuscar.value);
    const generoSeleccionado = selectGenero.value;
    const generoNormalizado = generoSeleccionado ? normalizar(generoSeleccionado) : "";

    const resultado = peliculas.filter(p => {
        const titulo = normalizar(p.titulo);
        const genero = normalizar(p.genero);

        const coincideTexto = titulo.includes(texto) || genero.includes(texto);
        const coincideGenero = !generoNormalizado || genero === generoNormalizado;

        return coincideTexto && coincideGenero;
    });

    mostrarPeliculas(resultado);
}

inputBuscar.addEventListener("input", aplicarFiltros);
selectGenero.addEventListener("change", aplicarFiltros);

function mostrarMain(){
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
    document.getElementById("btnLogout").style.display = "inline-block";
    document.getElementById("btnAgregar").style.display = "inline-block";
    mostrarPeliculas(peliculas);
}

// ================= INICIAL =================
if(localStorage.getItem("usuarioLogueado")){
    mostrarMain();
}
