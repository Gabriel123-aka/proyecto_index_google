// Seleccionamos los elementos del HTML
const searchInput = document.getElementById('searchInput');
const btnSearch = document.getElementById('btnSearch');
const btnLucky = document.getElementById('btnLucky');

// Función que ejecuta la redirección
function realizarBusqueda() {
    // Obtenemos el texto del input y quitamos espacios extra al inicio o final
    const query = searchInput.value.trim();
    
    // Si el usuario escribió algo, hacemos la redirección
    if (query !== "") {
        // Usamos encodeURIComponent para transformar espacios y caracteres especiales de forma segura para URLs
        const url = `https://google.com/search?q=${encodeURIComponent(query)}`;
        window.location.href = url;
    }
}

// Acción 1: Si el usuario hace click en "Buscar con Google"
btnSearch.addEventListener('click', realizarBusqueda);

// Acción 2: Si el usuario hace click en "Me siento con suerte"
btnLucky.addEventListener('click', realizarBusqueda);

// Acción 3: Si el usuario presiona la tecla "Enter" estando en la barra de búsqueda
searchInput.addEventListener('keydown', function(evento) {
    if (evento.key === 'Enter') {
        realizarBusqueda();
    }
});