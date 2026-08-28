//Variables
const selects = document.querySelectorAll('select');

const resultado = document.getElementById('resultado');

const max = new Date().getFullYear(); //getFullYear nos trae el año actual
const min = max - 15;

//Generar el objeto para la busqueda
const datosBusqueda = {
    marca: '',
    year: '',
    minimo: '',
    maximo: '',
    puertas: '',
    transmision: '',
    color: ''
}

//Eventos
document.addEventListener('DOMContentLoaded', () => {
    mostrarAutos(autos); // muestra los autos al cargar

    llenarSelect(); // Llena las opciones de años
    selects.forEach(select => {
        select.addEventListener('change', (e) => {
            datosBusqueda[e.target.id] = e.target.value;
            filtrarAuto();
        });
    })
})



//Funciones
function mostrarAutos(autos) {
    limpiarHTML();
    if (autos.length === 0) {
        const mensajeAlerta = document.createElement('P');
        mensajeAlerta.textContent = 'No se ha encontrado ningun coche';
        mensajeAlerta.classList.add('alerta','error');
        resultado.appendChild(mensajeAlerta);
        return;
    }
    autos.forEach(auto => {
        const autoHTML = document.createElement('p');
        const { marca, modelo, year, precio, puertas, color, transmision } = auto;
        autoHTML.innerHTML = `
            ${marca} ${modelo} - ${year} - Precio: $${precio} - 
            ${puertas} - Color: ${color} - Transmision: ${transmision}
        `;
        resultado.appendChild(autoHTML);
    });

}
function limpiarHTML() {
    while (resultado.firstChild) {
        resultado.removeChild(resultado.firstChild);
    }
}
function llenarSelect() {
    for (let i = max; i >= min; i--) {
        const opcion = document.createElement('option');
        opcion.value = i;
        opcion.textContent = i;
        year.appendChild(opcion); // Agrega las opciones de años al select
    }
}

function filtrarAuto() {
    const autosFiltrados = autos
        .filter(filtrarMarca)
        .filter(filtrarYear)
        .filter(filtrarPuertas)
        .filter(filtrarColor)
        .filter(filtrarTransmision)
        .filter(filtrarMaximo)
        .filter(filtrarMinimo);

    mostrarAutos(autosFiltrados);
}

function filtrarMarca(auto) {
    if (datosBusqueda.marca) {
        return auto.marca === datosBusqueda.marca;
    }
    return auto;
}
function filtrarYear(auto) {
    if (datosBusqueda.year) {
        return auto.year === Number(datosBusqueda.year);
    }
    return auto;
}
function filtrarPuertas(auto) {
    if (datosBusqueda.puertas) {
        return auto.puertas === Number(datosBusqueda.puertas);
    }
    return auto;
}
function filtrarColor(auto) {
    if (datosBusqueda.color) {
        return auto.color === datosBusqueda.color;
    }
    return auto;
}
function filtrarTransmision(auto) {
    if (datosBusqueda.transmision) {
        return auto.transmision === datosBusqueda.transmision;
    }
    return auto;
}
function filtrarMinimo(auto) {
    if (datosBusqueda.minimo) {
        return auto.precio >= datosBusqueda.minimo;
    }
    return auto;
}
function filtrarMaximo(auto) {
    if (datosBusqueda.maximo) {
        return auto.precio <= datosBusqueda.maximo;
    }
    return auto;
}