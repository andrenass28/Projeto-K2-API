describe('API Login - ServeRest', () => {
  it('deve realizar login com sucesso', () => {
    cy.request({
      method: 'POST',
      url: '/login',
      body: {
        email: 'andre@teste.com',
        password: '123456'
      }
    }).then((loginResponse) => {
      expect(loginResponse.status).to.eq(200);
      expect(loginResponse.body).to.have.property('message', 'Login realizado com sucesso');
      expect(loginResponse.body).to.have.property('authorization').and.not.to.be.empty;
    });
  });

  it('nao deve realizar login com email invalido', () => {
    cy.request({
      method: 'POST',
      url: '/login',
      failOnStatusCode: false,
      body: {
        email: 'teste@teste.com',
        password: '123456'
      }
    }).then((loginResponse) => {
      expect(loginResponse.status).to.eq(401);
      expect(loginResponse.body).to.have.property('message');
      expect(loginResponse.body.message).to.include('Email e/ou senha');
    });
  });

  it('nao deve realizar login com senha em branco', () => {
    cy.request({
      method: 'POST',
      url: '/login',
      failOnStatusCode: false,
      body: {
        email: 'andre@teste.com',
        password: ''
      }
    }).then((loginResponse) => {
      expect(loginResponse.status).to.eq(400);
      expect(loginResponse.body).to.have.property('password');
      expect(loginResponse.body.password.toLowerCase()).to.include('branco');
    });
  });
});
