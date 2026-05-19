const contenedor = document.getElementById("lista-personas");

// Función para obtener a los usuarios
const obtenerUsuarios = async () => {
    
    try {
        // Extraer los 10 usuarios que pide el reto
        const peticion = await fetch("https://randomuser.me/api/?results=10");
        const datos = await peticion.json();
        const personas = datos.results; 
        // Extraer la información de los usuarios solicitada
        for (let persona of personas) {
            const nombre = `${persona.name.first} ${persona.name.last}`;
            const genero = persona.gender;
            const ubicacion = `${persona.location.city}, ${persona.location.country}`;
            const email = persona.email;
            const nacimiento = persona.dob.date.substring(0, 10); 
            const foto = persona.picture.large;

            contenedor.innerHTML += `
                <div class="tarjeta">
                    <img src="${foto}" alt="Foto de ${nombre}">
                    <h2>${nombre}</h2>
                    <p><strong>Género:</strong> ${genero}</p>
                    <p><strong>Ubicación:</strong> ${ubicacion}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Cumpleaños:</strong> ${nacimiento}</p>
                </div>
            `;
        }

    } catch (error) {
        // Manejo de errores
        contenedor.innerHTML = `<p>Error al cargar los datos del servidor.</p>`;
        console.log(error);
    }
};

obtenerUsuarios();