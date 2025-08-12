const claveAPI = "eYAVFx3nIGgc4PPulutXZWfQtO5PvbjvRcVqFh4f";
const entradaFecha = document.getElementById("date");
const botonBuscar = document.getElementById("buscarBTN");
const botonFavoritos = document.getElementById("FavoritosBTN");
const listaFavoritos = document.getElementById("favoritos-lista");

const tituloAPOD = document.getElementById("apod-title");
const fechaAPOD = document.getElementById("apod-date");
const contenedorMediaAPOD = document.getElementById("apod-media");
const explicacionAPOD = document.getElementById("apod-explanation");

let apodActual = {}; // Guarda el APOD que se está mostrando

// Limitar fecha máxima a hoy
entradaFecha.max = new Date().toISOString().split("T")[0];

// Función para obtener el APOD
async function obtenerAPOD(fecha) {
    try {
        const url = fecha
            ? `https://api.nasa.gov/planetary/apod?api_key=${claveAPI}&date=${fecha}`
            : `https://api.nasa.gov/planetary/apod?api_key=${claveAPI}`;
        
        const respuesta = await axios.get(url);
        apodActual = respuesta.data;
        mostrarAPOD(apodActual);
    } catch (error) {
        console.error("Error al obtener APOD:", error);
    }
}

// Mostrar APOD en pantalla
function mostrarAPOD(datos) {
    tituloAPOD.textContent = datos.title;
    fechaAPOD.textContent = datos.date;
    explicacionAPOD.textContent = datos.explanation;

    contenedorMediaAPOD.innerHTML = "";
    if (datos.media_type === "image") {
        contenedorMediaAPOD.innerHTML = `<img src="${datos.url}" alt="${datos.title}">`;
    } else if (datos.media_type === "video") {
        contenedorMediaAPOD.innerHTML = `<iframe src="${datos.url}" frameborder="0" allowfullscreen></iframe>`;
    }
}

// Guardar APOD actual en favoritos
function guardarEnFavoritos() {
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    if (!favoritos.some(fav => fav.date === apodActual.date)) {
        favoritos.push(apodActual);
        localStorage.setItem("favoritos", JSON.stringify(favoritos));
        mostrarFavoritos();
    }
}

function mostrarFavoritos() {
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    listaFavoritos.innerHTML = "";

    favoritos.forEach(fav => {
        // Crear contenedor de tarjeta
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta-favorito");

        // Contenido de la tarjeta
        tarjeta.innerHTML = `
            <img src="${fav.url}" alt="${fav.title}" class="imagen-favorito">
            <div class="info-favorito">
                <h3>${fav.title}</h3>
                <p>${fav.date}</p>
            </div>
        `;

        // Evento para mostrar APOD al hacer clic en la tarjeta
        tarjeta.addEventListener("click", () => mostrarAPOD(fav));

        // Agregar la tarjeta al contenedor
        listaFavoritos.appendChild(tarjeta);
    });
}

// Eventos
botonBuscar.addEventListener("click", () => {
    if (entradaFecha.value) {
        obtenerAPOD(entradaFecha.value);
    }
});

botonFavoritos.addEventListener("click", guardarEnFavoritos);

// Inicialización
obtenerAPOD(); // Cargar foto del día al iniciar
mostrarFavoritos(); // Cargar favoritos guardados
