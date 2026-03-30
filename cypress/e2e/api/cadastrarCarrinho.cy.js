describe('API Carrinhos - Cadastro', () => {
  // Executa uma unica vez antes de todos os testes: cria usuario admin, faz login e cadastra carrinho.
  before(() => {
    const email = `admin.carrinho.${Date.now()}@teste.com`;
    const password = '123456';

    cy.request('POST', '/usuarios', {
      nome: 'Admin Carrinho Cypress',
      email,
      password,
      administrador: 'true'
    }).then((createRes) => {
      expect(createRes.status).to.eq(201);

      cy.request('POST', '/login', { email, password })
        .its('body.authorization')
        .then((token) => {
          // Cadastra carrinho com os dois produtos conhecidos, 2 unidades cada.
          cy.request({
            method: 'POST',
            url: '/carrinhos',
            headers: { Authorization: token },
            body: {
              produtos: [
                { idProduto: 'BeeJh5lz3k6kSIzA', quantidade: 2 }, // Logitech MX Vertical
                { idProduto: 'K6leHdftCeOJj8BJ', quantidade: 2 }  // Samsung 60 polegadas
              ]
            }
          }).then((res) => {
            cy.wrap(res).as('cadastroResponse');
            cy.wrap(res.body._id).as('idCarrinho');
          });
        });
    });
  });

  it('deve cadastrar carrinho com sucesso', function () {
    // Valida resposta do cadastro salva no before.
    expect(this.cadastroResponse.status).to.eq(201);
    expect(this.cadastroResponse.body).to.have.property('message', 'Cadastro realizado com sucesso');
    expect(this.cadastroResponse.body).to.have.property('_id').and.not.to.be.empty;
  });

  it('deve buscar o carrinho cadastrado e validar todos os campos', function () {
    // Busca o carrinho pelo ID retornado no cadastro.
    cy.request({
      method: 'GET',
      url: `/carrinhos/${this.idCarrinho}`
    }).then((buscaResponse) => {
      expect(buscaResponse.status).to.eq(200);

      // Valida campos raiz do carrinho.
      expect(buscaResponse.body).to.have.property('_id', this.idCarrinho);
      expect(buscaResponse.body).to.have.property('precoTotal', 11420); // (470 * 2) + (5240 * 2)
      expect(buscaResponse.body).to.have.property('quantidadeTotal', 4);
      expect(buscaResponse.body).to.have.property('idUsuario').and.not.to.be.empty;

      // Valida estrutura do array de produtos.
      const produtos = buscaResponse.body.produtos;
      expect(produtos).to.be.an('array').with.length(2);

      // Valida campos do primeiro produto (Logitech MX Vertical).
      expect(produtos[0]).to.include({
        idProduto: 'BeeJh5lz3k6kSIzA',
        quantidade: 2,
        precoUnitario: 470
      });

      // Valida campos do segundo produto (Samsung 60 polegadas).
      expect(produtos[1]).to.include({
        idProduto: 'K6leHdftCeOJj8BJ',
        quantidade: 2,
        precoUnitario: 5240
      });
    });
  });
});
