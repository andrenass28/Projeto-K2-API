# Automacao Cypress API - ServeRest

Projeto de automacao de testes de API com Cypress utilizando a API pública `https://serverest.dev`.

## Tecnologias

- [Cypress](https://www.cypress.io/) 15+
- Node.js 18+

## Estrutura do projeto

```
cypress/
  e2e/
    api/
      login.cy.js             # Testes de autenticacao
      listarProdutos.cy.js    # Testes de listagem de produtos
      cadastrarCarrinho.cy.js # Testes de cadastro e busca de carrinho
cypress.config.js
package.json
```

## Configuracao

- **baseUrl:** `https://serverest.dev`
- **Video:** desabilitado
- **Screenshot em falha:** habilitado

## Instalar dependencias

```bash
npm install
```

## Executar testes

| Comando | Descricao |
|---|---|
| `npm run cy:run` | Executa todos os testes em modo headless |
| `npm run cy:open` | Abre a interface interativa do Cypress |
| `npm run cy:login` | Executa apenas os testes de login |

## Cenarios implementados

### Login (`POST /login`)

- Deve realizar login com sucesso e retornar token de autorizacao
- Nao deve realizar login com email invalido (esperado: 401)
- Nao deve realizar login com senha em branco (esperado: 400)

### Listagem de Produtos (`GET /produtos`)

- Deve listar os dois produtos esperados e validar campos fixos:
  - Logitech MX Vertical (R$ 470)
  - Samsung 60 polegadas (R$ 5.240)

### Cadastro de Carrinho (`POST /carrinhos`)

- Cria usuario administrador dinamico via `POST /usuarios`
- Realiza login e obtem token de autorizacao
- Cadastra carrinho com os dois produtos conhecidos (2 unidades cada)
- Valida resposta do cadastro (status 201 e ID retornado)
- Busca o carrinho pelo ID e valida todos os campos:
  - Preco total: R$ 11.420
  - Quantidade total: 4 itens
  - Campos individuais de cada produto (idProduto, quantidade, precoUnitario)
