document.addEventListener('DOMContentLoaded', () => {
    const modeToggle = document.getElementById('modeToggle');
    const mensaje = document.getElementById('mensaje');

    const horaActual = new Date().getHours();
    const saludo = horaActual < 12 ? 'Buenos días' : horaActual < 18 ? 'Buenas tardes' : 'Buenas noches';
    mensaje.textContent = `${saludo}, bienvenido a mi currículum. Explora mi experiencia y habilidades.`;

    modeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const modoActivo = document.body.classList.contains('dark-mode');
        modeToggle.textContent = modoActivo ? 'Desactivar modo oscuro' : 'Activar modo oscuro';
    });
});
