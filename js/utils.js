export const validarCliente = (nome, email) => {
    if (!nome || !email) return false;
    return email.includes("@");
    };

export const criarElementoCliente = (cliente) => {
    const li = document.createElement("li");
    
    li.innerHTML = `
        <strong>${cliente.nome}</strong> - ${cliente.email}
        <button data-id="${cliente._id}">Excluir</button>
        `;

    return li;
};