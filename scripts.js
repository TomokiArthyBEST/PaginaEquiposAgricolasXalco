document.addEventListener('DOMContentLoaded', () => {
    
    const botonesPdf = document.querySelectorAll('.btn-pdf');
    
    botonesPdf.forEach(boton => {
        boton.addEventListener('click', (e) => {
            const rutaArchivo = boton.getAttribute('href');
            
            if (rutaArchivo.includes('RUTA_DE_TU_ARCHIVO')) {
                e.preventDefault(); 
                alert('¡Gracias por tu interés! Estamos actualizando nuestro catálogo para esta temporada. Por favor, contáctanos por WhatsApp para enviarte la información de inmediato.');
            }
        });
    });

    const seccionPromociones = document.querySelector('.promociones');
    if (seccionPromociones) {
        seccionPromociones.style.transition = 'transform 0.5s ease-in-out';
        setTimeout(() => {
            seccionPromociones.style.transform = 'scale(1.02)';
            setTimeout(() => {
                seccionPromociones.style.transform = 'scale(1)';
            }, 400);
        }, 800);
    }

    console.log("Equipos Agrícolas Xalco - Script cargado correctamente.");
});