// Atualiza o ano no rodapé automaticamente
document.getElementById("ano-atual").textContent = new Date().getFullYear();

// Renderiza os projetos na tela
const containerProjetos = document.getElementById("lista-projetos");

function carregarProjetos() {
  containerProjetos.innerHTML = ""; // Limpa antes de montar

  MEUS_PROJETOS.forEach((projeto) => {
    // Cria as etiquetas (tags) de tecnologias
    const tagsHTML = projeto.tecnologias
      .map((tech) => `<span class="tag">${tech}</span>`)
      .join("");

    const imagemHTML = projeto.imagem
      ? `<img src="${projeto.imagem}" alt="Captura de tela do ${projeto.titulo}" class="imagem-projeto">`
      : "";

    // Só cria os links se eles existirem no objeto
    const linkDemoHTML = projeto.linkDemo
      ? `<a href="${projeto.linkDemo}" target="_blank">Ver Projeto &rarr;</a>`
      : "";

    const linkCodigoHTML = projeto.linkCodigo
      ? `<a href="${projeto.linkCodigo}" target="_blank">Código-fonte</a>`
      : "";

    // Monta o cartão completo
    const card = document.createElement("article");
    card.className = "card-projeto";
    card.innerHTML = `
      <div>
        ${imagemHTML}
        <h3>${projeto.titulo}</h3>
        <p>${projeto.descricao}</p>
      </div>
      <div>
        <div class="tags">${tagsHTML}</div>
        <div class="card-links">
          ${linkDemoHTML}
          ${linkCodigoHTML}
        </div>
      </div>
    `;

    containerProjetos.appendChild(card);
  });
}


// Executa ao carregar a página
carregarProjetos();