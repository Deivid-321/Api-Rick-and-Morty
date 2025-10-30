
const apirickandmorty = async(pagina) => {
    let URI = `https://rickandmortyapi.com/api/character/?page=${pagina}`;
    const api = await fetch(URI);
    const data = await api.json();
    divRes = document.querySelector("#resultado");

   divRes.innerHTML = "";

   data.results.map((personaje)=> {
    console.log(personaje);
    divItem = document.createElement("div")
    divItem = `
    <div class = "card" style="width:19rem">
    <img src ="${personaje.image}" class="img-top" alt"Image API">
    <div class="card-body">
    <h2 class= "card-title"> ID: ${personaje.id}</h2>
    <h1 class= "card-title"> Name: ${personaje.name}</h1>
    <h1 class= "card-title"> Status: ${personaje.status}</h1>
    <h1 class= "card-title">Specie: ${personaje.species}</h1>
    <h1 class= "card-title">Gender: ${personaje.gender}</h1>

   
    `
    divRes.innerHTML += divItem;
   });
}

apirickandmorty(1);

const apirickandmorty2 = async(pagina) => {
    let URI = `https://rickandmortyapi.com/api/episode?page=${pagina}`;
    const api = await fetch(URI);
    const data = await api.json();
    divRes = document.querySelector("#hola");

   divRes.innerHTML = "";

   data.results.map((personaje)=> {
    console.log(personaje);
    divItem = document.createElement("div")
    divItem = `
    <div class = "card" style="width:19rem">
    <div class="card-body">
    <h2 class= "card-title"> name: ${personaje.name}</h2>
    <h4> date: ${personaje.air_date}</h4>
    <h4> created: ${personaje.created}</h4>
    <h4> id: ${personaje.id}</h4>
    
    `
    divRes.innerHTML += divItem;
   });
}
apirickandmorty2(1);

const apirickandmorty3 = async(pagina) => {
    let URI = `https://rickandmortyapi.com/api/location?page=${pagina}`;
    const api = await fetch(URI);
    const data = await api.json();
    divRes = document.querySelector("#buenas");

   divRes.innerHTML = "";

   data.results.map((personaje)=> {
    console.log(personaje);
    divItem = document.createElement("div")
    divItem = `
    <div class = "card" style="width:19rem">
    <div class="card-body">
    <h2 class= "card-title"> id: ${personaje.id}</h2>
    <h4> Name: ${personaje.name}</h4>
    <h4> Type: ${personaje.type}</h4>
    <h4> Dimension: ${personaje.dimension}</h4>
    
    `
    divRes.innerHTML += divItem;
   });
}
apirickandmorty3(1);


