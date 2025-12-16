import {Cliente, ClienteService} from "./classes.js";
import {validarCliente, criarElementoCliente} from "./utils.js";

const API_URL = "https://crudcrud.com/api/2efdcb21455b4bf5bf4aea1691a7fa15/clientes";

const service = new ClienteService(API_URL);

const form = document.getElementById("formCliente");
const lista = document.getElementById("lista-clientes");

const carregarClientes = async () => {
    lista.innerHTML = "";

const clientes = await service.listar();

clientes
    .map(criarElementoCliente)
    .forEach((li) => lista.appendChild(li));
};

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!validarCliente(nome, email)) {
        alert("Por favor, preencha os campos corretamente.");
        return;
    }
const cliente = new Cliente(nome, email);
    await service.criar(cliente);
    form.reset();
    carregarClientes();
});

lista.addEventListener("click", async (event) => {
    if (event.target.tagName === "BUTTON") {
        const id = event.target.dataset.id;
        await service.excluir(id);
        carregarClientes();
    }
});

window.addEventListener("DOMContentLoaded", carregarClientes);
