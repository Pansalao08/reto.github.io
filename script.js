/**
 * ARCHIVO PRINCIPAL DE LÓGICA - RETO 10 PROYECTOS JS
 * Estudiante: [Tu Nombre]
 * Año: 2026
 */

// ---------------------------------------------------
// 0. GESTIÓN DE NAVEGACIÓN
// ---------------------------------------------------
function mostrarProyecto(id) {
    // Seleccionamos todas las secciones de proyectos
    const secciones = document.querySelectorAll('.proyecto-section');
    
    // Ocultamos todas con un bucle
    secciones.forEach(sec => {
        sec.style.display = 'none';
    });

    // Mostramos solo la que nos interesa
    const destino = document.getElementById(id);
    destino.style.display = 'block';
    
    // Scroll suave hacia arriba al cambiar
    window.scrollTo({ top: 0, behavior: 'smooth' });
    console.log("Cambiando a proyecto: " + id);
}

// ---------------------------------------------------
// 1. LÓGICA DEL CONTADOR
// ---------------------------------------------------
let contadorData = parseInt(localStorage.getItem('valorGuardado')) || 0;

function actualizarUIContador() {
    const p1Display = document.getElementById('valor-contador');
    p1Display.innerText = contadorData;

    // Lógica de colores dinámica
    if (contadorData > 0) p1Display.style.color = "#2ecc71";
    else if (contadorData < 0) p1Display.style.color = "#e74c3c";
    else p1Display.style.color = "#95a5a6";

    // Persistencia
    localStorage.setItem('valorGuardado', contadorData);
}

function cambiarContador(n) {
    contadorData += n;
    actualizarUIContador();
}

function reiniciarContador() {
    if(confirm("¿Seguro que quieres reiniciar el contador?")) {
        contadorData = 0;
        actualizarUIContador();
    }
}
// Inicializar estado del contador al cargar
actualizarUIContador();

// ---------------------------------------------------
// 2. LÓGICA DE LISTA DE TAREAS
// ---------------------------------------------------
let dbTareas = JSON.parse(localStorage.getItem('tareas_js')) || [];

function agregarTarea() {
    const input = document.getElementById('tarea-input');
    if (input.value.trim() === "") return alert("Escribe algo primero");

    const nuevaTarea = {
        id: Date.now(),
        texto: input.value,
        completada: false
    };

    dbTareas.push(nuevaTarea);
    input.value = "";
    renderizarTareas();
}

function renderizarTareas() {
    const listaUL = document.getElementById('lista-tareas');
    listaUL.innerHTML = "";

    dbTareas.forEach(tarea => {
        const li = document.createElement('li');
        li.className = "task-item";
        li.innerHTML = `
            <span style="${tarea.completada ? 'text-decoration:line-through; opacity:0.5' : ''}">
                ${tarea.texto}
            </span>
            <div>
                <button onclick="checkTarea(${tarea.id})" class="btn-check">✔</button>
                <button onclick="borrarTarea(${tarea.id})" class="btn-del">🗑</button>
            </div>
        `;
        listaUL.appendChild(li);
    });
    localStorage.setItem('tareas_js', JSON.stringify(dbTareas));
}

function checkTarea(id) {
    dbTareas = dbTareas.map(t => t.id === id ? {...t, completada: !t.completada} : t);
    renderizarTareas();
}

function borrarTarea(id) {
    dbTareas = dbTareas.filter(t => t.id !== id);
    renderizarTareas();
}
renderizarTareas();

// ---------------------------------------------------
// 3. ADIVINA EL NÚMERO
// ---------------------------------------------------
let secreto = Math.floor(Math.random() * 100) + 1;
let cuentaIntentos = 0;

function comprobarAdivinanza() {
    const input = document.getElementById('input-adivina');
    const msg = document.getElementById('mensaje-adivina');
    const num = parseInt(input.value);
    
    if(isNaN(num)) return;

    cuentaIntentos++;
    document.getElementById('intentos-adivina').innerText = cuentaIntentos;

    if (num === secreto) {
        msg.innerHTML = "<span style='color:green'>¡LO LOGRASTE!</span>";
        confetti(); // Si quieres añadir efectos extra
    } else if (num < secreto) {
        msg.innerText = "Demasiado bajo... intenta un número mayor.";
    } else {
        msg.innerText = "Demasiado alto... intenta un número menor.";
    }
}

function resetAdivina() {
    secreto = Math.floor(Math.random() * 100) + 1;
    cuentaIntentos = 0;
    document.getElementById('intentos-adivina').innerText = "0";
    document.getElementById('mensaje-adivina').innerText = "Juego reiniciado.";
}

// ---------------------------------------------------
// 4. CALCULADORA
// ---------------------------------------------------
const screen = document.getElementById('pantalla');
function insertar(char) { screen.value += char; }
function limpiarPantalla() { screen.value = ""; }
function calcular() {
    try {
        // Validación para división por cero
        if(screen.value.includes('/0')) {
            screen.value = "Error: Div / 0";
            return;
        }
        screen.value = eval(screen.value);
    } catch (e) {
        screen.value = "Error de sintaxis";
    }
}

// ---------------------------------------------------
// 5. COLOR ALEATORIO
// ---------------------------------------------------
function cambiarColor() {
    const letras = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letras[Math.floor(Math.random() * 16)];
    }
    document.getElementById('caja-color').style.backgroundColor = color;
    document.getElementById('hex-color').innerText = color;
}

function copiarColor() {
    const texto = document.getElementById('hex-color').innerText;
    navigator.clipboard.writeText(texto).then(() => alert("Copiado: " + texto));
}

// ---------------------------------------------------
// 6. TEMPORIZADOR
// ---------------------------------------------------
let runningTimer;
function iniciarTimer() {
    let m = parseInt(document.getElementById('minutos').value) || 0;
    let s = parseInt(document.getElementById('segundos').value) || 0;
    let totalSegundos = (m * 60) + s;

    if(totalSegundos <= 0) return;

    runningTimer = setInterval(() => {
        totalSegundos--;
        if(totalSegundos <= 0) {
            clearInterval(runningTimer);
            document.getElementById('display-timer').innerText = "¡FIN!";
            alert("¡Tiempo terminado!");
        } else {
            let min = Math.floor(totalSegundos / 60);
            let seg = totalSegundos % 60;
            document.getElementById('display-timer').innerText = 
                `${min < 10 ? '0'+min : min}:${seg < 10 ? '0'+seg : seg}`;
        }
    }, 1000);
}
function pausarTimer() { clearInterval(runningTimer); }
function resetTimer() {
    clearInterval(runningTimer);
    document.getElementById('display-timer').innerText = "00:00";
}

// ---------------------------------------------------
// 7. GENERADOR DE PASSWORDS
// ---------------------------------------------------
function generarPassword() {
    const len = document.getElementById('pass-longitud').value;
    const low = "abcdefghijklmnopqrstuvwxyz";
    const upp = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const num = "0123456789";
    const sym = "!@#$%^&*()_+";
    
    let banco = low;
    if(document.getElementById('pass-mayus').checked) banco += upp;
    if(document.getElementById('pass-nums').checked) banco += num;
    if(document.getElementById('pass-syms').checked) banco += sym;

    let res = "";
    for(let i=0; i<len; i++) {
        res += banco.charAt(Math.floor(Math.random() * banco.length));
    }
    document.getElementById('pass-resultado').value = res;
}

function copiarPassword() {
    const p = document.getElementById('pass-resultado');
    p.select();
    document.execCommand("copy");
    alert("Password copiado");
}

// ---------------------------------------------------
// 8. MODO OSCURO
// ---------------------------------------------------
function toggleTema() {
    document.body.classList.toggle('dark-mode');
    const esOscuro = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme-pref', esOscuro ? 'dark' : 'light');
}
// Cargar preferencia al inicio
if(localStorage.getItem('theme-pref') === 'dark') document.body.classList.add('dark-mode');

// ---------------------------------------------------
// 9. PIEDRA PAPEL TIJERA
// ---------------------------------------------------
let uScore = 0, pcScore = 0;
function jugarPPT(user) {
    const opciones = ['piedra', 'papel', 'tijera'];
    const pc = opciones[Math.floor(Math.random() * 3)];
    let res = "";

    if(user === pc) res = "Empate técnico";
    else if((user === 'piedra' && pc === 'tijera') || 
            (user === 'papel' && pc === 'piedra') || 
            (user === 'tijera' && pc === 'papel')) {
        res = "¡Punto para ti!";
        uScore++;
    } else {
        res = "La PC gana esta ronda";
        pcScore++;
    }

    document.getElementById('resultado-ppt').innerText = `Elegiste ${user}, la PC eligió ${pc}. ${res}`;
    document.getElementById('puntos-user').innerText = uScore;
    document.getElementById('puntos-pc').innerText = pcScore;
}

function resetPPT() {
    uScore = 0; pcScore = 0;
    document.getElementById('puntos-user').innerText = "0";
    document.getElementById('puntos-pc').innerText = "0";
    document.getElementById('resultado-ppt').innerText = "Marcador reiniciado";
}

// ---------------------------------------------------
// 10. GALERÍA CON FILTROS
// ---------------------------------------------------
const catalogo = [
    {src: 'https://picsum.photos/id/1025/400', cat: 'animales', tag: 'perro pug'},
    {src: 'https://picsum.photos/id/1074/400', cat: 'animales', tag: 'león gato'},
    {src: 'https://picsum.photos/id/1012/400', cat: 'animales', tag: 'perro campo'},
    {src: 'https://picsum.photos/id/1/400', cat: 'tecnologia', tag: 'laptop pc'},
    {src: 'https://picsum.photos/id/180/400', cat: 'tecnologia', tag: 'escritorio trabajo'},
    {src: 'https://picsum.photos/id/119/400', cat: 'tecnologia', tag: 'teclado'},
    {src: 'https://picsum.photos/id/10/400', cat: 'naturaleza', tag: 'bosque niebla'},
    {src: 'https://picsum.photos/id/1015/400', cat: 'naturaleza', tag: 'rio montañas'},
    {src: 'https://picsum.photos/id/1016/400', cat: 'naturaleza', tag: 'cañón desierto'}
];

function renderFotos(datos) {
    const grid = document.getElementById('galeria-grid');
    grid.innerHTML = "";
    datos.forEach(imgData => {
        const img = document.createElement('img');
        img.src = imgData.src;
        img.onclick = () => {
            document.getElementById('img-modal').src = imgData.src;
            document.getElementById('modal').style.display = 'flex';
        };
        grid.appendChild(img);
    });
}

function filtrarGaleria() {
    const query = document.getElementById('busqueda-galeria').value.toLowerCase();
    const filtrado = catalogo.filter(i => i.tag.includes(query));
    renderFotos(filtrado);
}

function filtrarCategoria(c) {
    if(c === 'todas') renderFotos(catalogo);
    else renderFotos(catalogo.filter(i => i.cat === c));
}

function cerrarModal() { document.getElementById('modal').style.display = 'none'; }

// Inicializar galería
renderFotos(catalogo);