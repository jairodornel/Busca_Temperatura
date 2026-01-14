async function verificar() {
  const cidade = document.getElementById('cida').value;
  const chaveAPI = ""; // Você consegue essa chave se cadastrando na API
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&units=metric&appid=${chaveAPI}&lang=pt_br`;

  try {
    const resposta = await fetch(url);
    
    if (resposta.status === 404) {
      alert("Cidade não encontrada! Digite um nome válido. 🏙️");
      return;
    }

  // Fazendo o pedido
  const dados = await resposta.json();

  console.log(dados)

  // Temperatura

  const elementoTemp= document.getElementById('temp'); 

  const tempArredondada = Math.floor(dados.main.temp);
  elementoTemp.innerText =  " Temperatura "+ tempArredondada + "°C"; 

  // Temperatura Minima

  const elementoTemp1= document.getElementById('temp1'); 

  const tempArredondada1 = Math.floor(dados.main.temp_min);
  elementoTemp1.innerText =  " Mínima "+ tempArredondada1 + "°C"; 

// Temperatura Maxima 
  const elementoTemp2= document.getElementById('temp2'); 

  const tempArredondada2 = Math.floor(dados.main.temp_max);
  elementoTemp2.innerText =  " Máxima "+ tempArredondada2 + "°C"; 

  // Esconder Div 

  const div = document.getElementById('resul'); 
  
  // Se estiver escondida, mostra. Se estiver visível, esconde.
  if (div.style.display === "none") {
    div.style.display = "flex"; 
  } else {
    div.style.display = "none";
  }


  } catch (erro) {
    console.error("Erro na busca:", erro);
  }

}



