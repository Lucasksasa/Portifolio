const projects = [
  {
    title: "API de Produtos",
    description: "API REST com Spring Boot e CRUD completo.",
    link: "#"
  },
  {
    title: "Sistema de Tarefas",
    description: "Gerenciamento de tarefas com JavaScript puro.",
    link: "#"
  },
  {
    title: "Sistema de Vendas",
    description: "Controle de clientes, vendas e estoque.",
    link: "#"
  }
];

const container = document.getElementById("projects");

projects.forEach(project => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <a href="${project.link}">Ver projeto</a>
  `;

  container.appendChild(card);
});
