if('serviceWorker' in navigator){
    navigator.serviceWorker.register('/sw.js')
    .then(()=>{
        console.log('service worker prendido')
    })
    .catch(err=>{
        console.log('Trono pq ', err)
    })
}

document.getElementById('btn').addEventListener('click', ()=>{
    fetch('/datos')
    .then(res =>res.json())
    .then(data=>{
        document.getElementById('resultado').innerHTML = `
        <h1>${data.nombre}</h1>
        <p>${data.carrera}</p>
        `
    });
});

