const { By, until } = require('selenium-webdriver');
const { expect } = require('chai');
const { crearDriver, tomarCaptura } = require('../helpers');

describe('Historia #1 - Login', function () {
  this.timeout(15000);
  let driver;

  beforeEach(async function () {
    driver = await crearDriver();
    await driver.get('http://localhost:3001');
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('Camino feliz: login con credenciales correctas debe mostrar Contactos', async function () {
    await driver.findElement(By.css('[data-testid="input-usuario"]')).sendKeys('admin');
    await driver.findElement(By.css('[data-testid="input-contrasena"]')).sendKeys('1234');
    await driver.findElement(By.css('[data-testid="btn-login"]')).click();

    await driver.wait(until.elementLocated(By.css('h2')), 5000);
    const titulo = await driver.findElement(By.css('h2')).getText();

    await tomarCaptura(driver, 'login-camino-feliz');
    expect(titulo).to.equal('Contactos');
  });

  it('Prueba negativa: login con credenciales incorrectas debe mostrar error', async function () {
    await driver.findElement(By.css('[data-testid="input-usuario"]')).sendKeys('admin');
    await driver.findElement(By.css('[data-testid="input-contrasena"]')).sendKeys('clave-mala');
    await driver.findElement(By.css('[data-testid="btn-login"]')).click();

    await driver.wait(until.elementLocated(By.css('[data-testid="error-login"]')), 5000);
    const error = await driver.findElement(By.css('[data-testid="error-login"]')).getText();

    await tomarCaptura(driver, 'login-prueba-negativa');
    expect(error).to.equal('Usuario o contraseña incorrectos');
  });

  it('Prueba de límites: login con campos vacíos no debe redirigir a Contactos', async function () {
    await driver.findElement(By.css('[data-testid="btn-login"]')).click();
    await driver.sleep(1500);

    const elementos = await driver.findElements(By.css('h2'));
    let seRedirigio = false;
    for (const el of elementos) {
      const texto = await el.getText();
      if (texto === 'Contactos') seRedirigio = true;
    }

    await tomarCaptura(driver, 'login-prueba-limites');
    expect(seRedirigio).to.equal(false);
  });
});