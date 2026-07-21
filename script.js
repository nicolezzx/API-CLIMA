// COLOQUE SUA CHAVE AQUI
const API_KEY = "8f55a02b301624ab3042d146753ba681";



// função de aviso

function showWarning(mensagem){

document.querySelector("#aviso").innerHTML = mensagem;

}



// limpar tela

function clearInfo(){

showWarning("");

document.querySelector("#resultado").style.display="none";

}



// buscar clima

async function buscarClima(){


clearInfo();

showWarning("Carregando...");



let cidade = 
document.querySelector("#cidade").value;



try{


// pegar localização da cidade

let geo = 
`https://api.openweathermap.org/geo/1.0/direct?q=${cidade}&limit=1&appid=${API_KEY}`;



let resposta = await fetch(geo);



let local = await resposta.json();



if(local.length === 0){

throw new Error("Cidade não encontrada");

}



let latitude = local[0].lat;

let longitude = local[0].lon;



// pegar clima

let climaURL =

`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric&lang=pt_br`;



let clima = await fetch(climaURL);



let dados = await clima.json();



mostrarClima(dados);



mostrarMapa(latitude,longitude);



}

catch(erro){

showWarning(erro.message);

}



}




// mostrar informações

function mostrarClima(dados){


showWarning("");



document.querySelector("#cidadeNome")
.innerHTML = dados.name;



document.querySelector("#temperatura")
.innerHTML = dados.main.temp + "°C";



document.querySelector("#descricao")
.innerHTML = dados.weather[0].description;



document.querySelector("#vento")
.innerHTML =
"Vento: " + dados.wind.speed + " km/h";



document.querySelector("#imagemClima")
.src =
`https://openweathermap.org/img/wn/${dados.weather[0].icon}@2x.png`;



document.querySelector("#resultado")
.style.display="block";


}




// mapa

function mostrarMapa(lat,lon){


document.querySelector("#mapa").innerHTML="";



let mapa = L.map("mapa")
.setView([lat,lon],13);



L.tileLayer(

"https://tile.openstreetmap.org/{z}/{x}/{y}.png"

).addTo(mapa);



L.marker([lat,lon])
.addTo(mapa);


}