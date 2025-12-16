export class Cliente {
    constructor(nome, email, id=null) {
        this.nome = nome;
        this.email = email;
        this.id = id;
    }
}

export class ClienteService {
    constructor(apiUrl) {
        this.apiUrl = apiUrl;
    }

     async listar() {
const response = await fetch(this.apiUrl);
return response.json();
}

    async criar(cliente) {
        return fetch(this.apiUrl, {
            method: "POST",
            headers: {"content-type": "application/json"},
            body: JSON.stringify(cliente)
        });
    }
    async excluir(id) {
        return fetch(`${this.apiUrl}/${id}`, {
            method: "DELETE"
        });
    }
}
