let amigos = [];

function normalizarNombre(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, "");
}

function esNombreValido(nombre) {
    const soloLetras = /^[a-zA-ZáÁéÉíÍóÓúÚñÑ\s]+$/;
    const inputAmigo = document.getElementById("amigo");

    if (!soloLetras.test(nombre)) {
        alert("Por favor, escribe solo letras (NO números ni caracteres especiales).");
        inputAmigo.value = "";
        return false;
    }

    if (nombre.length > 16) {
        alert("El nombre no debe tener más de 16 caracteres.");
        inputAmigo.value = "";
        return false;
    }

    return true;
}

function agregarAmigo() {
    const inputAmigo = document.getElementById("amigo");
    const amigo = inputAmigo.value;

    if (!esNombreValido(amigo)) return false;

    const nombreNormalizado = normalizarNombre(amigo);

    const yaExiste = amigos.some(nombreGuardado =>
        normalizarNombre(nombreGuardado) === nombreNormalizado
    );

    if (yaExiste) {
        alert("Este nombre ya está registrado. Intenta con otro, por favor.");
        inputAmigo.value = "";
        return false;
    }

    amigos.push(amigo);
    inputAmigo.value = "";
    mostrarLista();

    return true;
}

function mostrarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach(amigo => {
        const li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert("Debes ingresar al menos 2 nombres para sortear.");
        return;
    }

    const indice = Math.floor(Math.random() * amigos.length);
    const amigoSeleccionado = amigos[indice];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li><strong>Tu amigo secreto es:</strong> ${amigoSeleccionado}</li>`;

    amigos = [];
    mostrarLista();
}

function reiniciar() {
    amigos = [];

    document.getElementById("listaAmigos").innerHTML = "";
    document.getElementById("resultado").innerHTML = "";
    document.getElementById("amigo").value = "";
}
