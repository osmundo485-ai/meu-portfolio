const projetos = [
    {
        nome: "Site de Loja",
        descricao: "Projeto de uma loja virtual com HTML e CSS",
        link: "#"
    },
    {
        nome: "Sistema de Cadastro",
        descricao: "Cadastro de usuários usando JavaScript",
        link: "#"
    },
    {
        nome: "Portfólio Pessoal",
        descricao: "Meu próprio portfólio profissional",
        link: "#"
    }
];

const lista = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
    const div = document.createElement("div");
    div.classList.add("projeto");

    div.innerHTML = `
        <h3>${projeto.nome}</h3>
        <p>${projeto.descricao}</p>
        <a href="${projeto.link}">Ver projeto</a>
    `;

    lista.appendChild(div);
});