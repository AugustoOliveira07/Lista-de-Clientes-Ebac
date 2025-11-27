const API_URL = "https://crudcrud.com/api/8e13dbf385c34237b012ad27d440c008/clientes";

// Carregar a lista de clientes ao carregar a página
document.addEventListener("DOMContentLoaded", carregarClientes);


document.getElementById("formCliente").addEventListener("submit", function (e) {
    e.preventDefault(); // Evita o reload da página

    // Pega os valores dos campos do formulário
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    // Cria o objeto cliente
    const cliente = { nome, email };

    // Envia a requisição para a API
    fetch(API_URL, {
        // Seleciona o método 
        method: "POST",
        headers: {"content-type": "application/json"},
        body: JSON.stringify(cliente)
    })
    // Converte a resposta para JSON
    .then(response => response.json())
    .then(()=> {
        carregarClientes();
        // limpa o formulário após o envio
        document.getElementById("formCliente").reset();
    })
    // Retorna um erro caso ocorra
    .catch(error => console.error("Erro ao cadastrar o cliente:", error));
});

// Função para carregar a lista de clientes
function carregarClientes() {
    fetch(API_URL)
    // Converte a resposta para JSON
    .then(response => response.json())
    .then(clientes => {
        const lista = document.getElementById("lista-clientes");
        lista.innerHTML = "";
        // Verifica cada cliente e adiciona à lista
        clientes.forEach(cliente => {
            const li = document.createElement("li");
           li.innerHTML = `
                    <strong>${cliente.nome}</strong> - ${cliente.email}
                    <button onclick="excluirCliente('${cliente._id}')">Excluir</button>
                `;
                lista.appendChild(li);
        });
    })
    // Retorna um erro caso ocorra
    .catch(error => console.error("Erro ao carregar a lista de clientes:", error));
}
// Função para excluir um cliente
function excluirCliente(id) {
    fetch(`${API_URL}/${id}`, {
        // Seleciona o método
        method: "DELETE"
    })
    .then(() => carregarClientes())
    // Retorna um erro caso ocorra
    .catch(error => console.error("Erro ao excluir o cliente:", error));
}