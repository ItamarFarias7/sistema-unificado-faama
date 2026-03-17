// 1. Pegamos a lista vazia lá do HTML usando o ID dela
const listaTermos = document.getElementById('lista-termos');

// 2. Criamos uma função assíncrona (porque ela vai buscar algo fora do HTML)
async function carregarGlossario() {
  try {
    // 3. O 'fetch' é a ferramenta do JS que busca dados (nossa "API" local)
    const resposta = await fetch('termos.json');
    const termos = await resposta.json(); // Transformamos a resposta em algo que o JS entende

    // 4. Para CADA termo dentro do arquivo JSON, fazemos o seguinte:
    termos.forEach(item => {
      // Cria um elemento <li>
      const li = document.createElement('li');
      li.classList.add('cartao-termo'); // Adiciona a classe do seu CSS
      
      // Injeta o título e a definição dentro do <li>
      li.innerHTML = `
        <h3>${item.termo}</h3>
        <p>${item.definicao}</p>
      `;
      
      // Joga esse <li> pronto para dentro da nossa lista no HTML
      listaTermos.appendChild(li);
    });

  } catch (erro) {
    console.error("Deu erro ao buscar os termos!", erro);
  }
}

// 5. Executa a função assim que a página carrega
carregarGlossario();