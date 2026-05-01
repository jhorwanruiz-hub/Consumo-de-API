async function obtenerHora() {
    const card = document.getElementById("card");
    try {
    const res = await fetch("https://timeapi.io/api/Time/current/zone?timeZone=America/Santo_Domingo");
    const { time: hora, date: fecha } = await res.json();

    card.innerHTML = `<p>Hora actual:</p><h2>${hora}</h2><p>${fecha}</p>`;
    } catch (e) {
    card.innerHTML = "Error al cargar la hora";
    }
}

setInterval(obtenerHora, 1000);