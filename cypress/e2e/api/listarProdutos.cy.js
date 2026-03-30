describe('API Produtos - Listagem', () => {
  it('deve listar os dois produtos esperados corretamente', () => {
    // Campos esperados para validacao da lista.
    const produtosEsperados = [
      {
        nome: 'Logitech MX Vertical',
        preco: 470,
        descricao: 'Mouse',
        _id: 'BeeJh5lz3k6kSIzA'
      },
      {
        nome: 'Samsung 60 polegadas',
        preco: 5240,
        descricao: 'TV',
        _id: 'K6leHdftCeOJj8BJ'
      }
    ];

    cy.request({
      method: 'GET',
      url: '/produtos'
    }).then((response) => {
      // Valida status e tamanho esperado do retorno.
      expect(response.status).to.eq(200);
      expect(response.body.quantidade).to.eq(2);
      expect(response.body.produtos).to.be.an('array').with.length(2);

      // Filtra somente os campos fixos para evitar falha por variacao de estoque.
      const produtosFiltrados = response.body.produtos.map((produto) => ({
        nome: produto.nome,
        preco: produto.preco,
        descricao: produto.descricao,
        _id: produto._id
      }));

      expect(produtosFiltrados).to.deep.equal(produtosEsperados);
    });
  });
});
