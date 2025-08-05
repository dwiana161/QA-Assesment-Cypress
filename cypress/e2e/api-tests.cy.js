const baseUrl = Cypress.config('baseUrl')

describe('Test API Assesment', () => {
  const headers = {
    Authorization: 'auth',
    'Content-Type': 'application/json'
  };

  const data = {
    name: "jessica",
    id_number: 123456,
    region_id: 25,
    lob_id: 1,
    owner_id: 1,
    created_by: "System"
  };

  it('should return 200 when all parameters are valid', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/api/v1/assessment`,
      headers,
      body: data
    }).then((response) => {
      expect(response.status).to.eq(200);
    });
  });

  it('should fail when name exceeds 25 characters', () => {
    const payload = { ...data, name: 'jessica kamila asdfgt hjklqwerty' };
    cy.request({
      method: 'POST',
      url: `${baseUrl}/api/v1/assessment`,
      headers,
      body: payload,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.not.eq(200);
    });
  });

  it('should fail when id_number exceeds 6 digits', () => {
    const payload = { ...data, id_number: 1234567 };
    cy.request({
      method: 'POST',
      url: `${baseUrl}/api/v1/assessment`,
      headers,
      body: payload,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.not.eq(200);
    });
  });

  it('should fail when region_id exceeds 5 digits', () => {
    const payload = { ...data, region_id: 1234567 };
    cy.request({
      method: 'POST',
      url: `${baseUrl}/api/v1/assessment`,
      headers,
      body: payload,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.not.eq(200);
    });
  });

  it('should fail when lob_id is out of range (e.g., 5)', () => {
    const payload = { ...data, lob_id: 5 };
    cy.request({
      method: 'POST',
      url: `${baseUrl}/api/v1/assessment`,
      headers,
      body: payload,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.not.eq(200);
    });
  });

  it('should fail when owner_id exceeds 1 digit', () => {
    const payload = { ...data, owner_id: 10 };
    cy.request({
      method: 'POST',
      url: `${baseUrl}/api/v1/assessment`,
      headers,
      body: payload,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.not.eq(200);
    });
  });

  it('should fail when created_by exceeds 50 characters', () => {
    const payload = { ...data, created_by: 'System12345 hjklfgrty qasdfgtrqw wqrtuhgnfr qwertyuihj qwertyhgfd gsjk' };
    cy.request({
      method: 'POST',
      url: `${baseUrl}/api/v1/assessment`,
      headers,
      body: payload,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.not.eq(200);
    });
  });

  it('should fail when a mandatory field is missing', () => {
    const { name, ...payload } = data;
    cy.request({
      method: 'POST',
      url: `${baseUrl}/api/v1/assessment`,
      headers,
      body: payload,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.not.eq(200);
    });
  });
  
  it('should fail when a mandatory field is missing', () => {
    const { name,id_number, ...payload } = data;
    cy.request({
      method: 'POST',
      url: `${baseUrl}/api/v1/assessment`,
      headers,
      body: payload,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.not.eq(200);
    });
  });
});
