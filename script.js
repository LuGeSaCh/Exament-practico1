

function cambiarTitulo() {
  const titulo = document.getElementById("titulo");
  const tituloPagina = document.getElementById("titulo-pagina");

  titulo.textContent = "HTML Y CSS Y JAVASCRIPT";
  tituloPagina.textContent = "HTML & CSS: Curso práctico avanzado";
}

function cambiarColorDescripcion() {
  const subtitulo = document.getElementById("subtitulo");
  const descripcion = document.getElementById("descripcion");

  subtitulo.style.color = "#2700b6ff";
  descripcion.style.color = "#6a028aff";
}

function agregarImagen() {
  const contenedorImagen = document.getElementById("contenedor-imagen");

  if (!contenedorImagen.querySelector("img")) {
    const img = document.createElement("img");
    img.src = "https://fastly.picsum.photos/id/237/200/300.jpg?hmac=TmmQSbShHz9CdQm0NkEjx1Dyh_Y984R9LpNrpvH2D_U";
    img.alt = "Imagensita";
    img.style.display = "block";
    img.style.marginTop = "20px";
    img.style.maxWidth = "300px";
    img.style.borderRadius = "8px";
    contenedorImagen.appendChild(img);
  }
}

function cambiarOrden() {
  const contenedor = document.getElementById("contenido-libro");
  if (contenedor.style.flexDirection === "column") {
    contenedor.style.display = "flex";
    contenedor.style.flexDirection = "row";
  } else {
    contenedor.style.display = "flex";
    contenedor.style.flexDirection = "column";
  }
}