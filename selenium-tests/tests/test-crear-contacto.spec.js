const { By, until } = require('selenium-webdriver');
const { expect } = require('chai');
const { crearDriver, tomarCaptura, login } = require('../helpers');

describe('Historia #2 - Crear Contacto', function () {
  this.timeout(15000);
  let driver;

  beforeEach(async function () {
    driver = await crearDriver();
    await login(driver);
    await driver.wait(until.elementLocated(By.css('h2')), 5000);
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('Camino feliz: agregar contacto con todos los datos válidos', async function () {
    await driver.findElement(By.css('[data-testid="input-nombre"]')).sendKeys('Test Selenium');
    await driver.findElement(By.css('[data-testid="input-telefono"]')).sendKeys('111222333');
    await driver.findElement(By.css('[data-testid="input-email"]')).sendKeys('selenium@test.com');
    await driver.findElement(By.css('[data-testid="btn-guardar"]')).click();

    await driver.wait(until.elementLocated(By.css('[data-testid="mensaje"]')), 5000);
    const mensaje = await driver.findElement(By.css('[data-testid="mensaje"]')).getText();

    await tomarCaptura(driver, 'crear-camino-feliz');
    expect(mensaje).to.equal('Contacto agregado con éxito');
  });

  it('Prueba negativa: intentar agregar contacto con campos vacíos', async function () {
    await driver.findElement(By.css('[data-testid="btn-guardar"]')).click();

    await driver.wait(until.elementLocated(By.css('[data-testid="mensaje"]')), 5000);
    const mensaje = await driver.findElement(By.css('[data-testid="mensaje"]')).getText();

    await tomarCaptura(driver, 'crear-prueba-negativa');
    expect(mensaje).to.equal('Todos los campos son obligatorios');
  });

  it('Prueba de límites: agregar contacto con nombre extremadamente largo', async function () {
    const nombreLargo = 'A'.repeat(300);
    await driver.findElement(By.css('[data-testid="input-nombre"]')).sendKeys(nombreLargo);
    await driver.findElement(By.css('[data-testid="input-telefono"]')).sendKeys('999888777');
    await driver.findElement(By.css('[data-testid="input-email"]')).sendKeys('limite@test.com');
    await driver.findElement(By.css('[data-testid="btn-guardar"]')).click();

    await driver.sleep(1500);
    const mensaje = await driver.findElement(By.css('[data-testid="mensaje"]')).getText();

    await tomarCaptura(driver, 'crear-prueba-limites');
    // Documentamos el comportamiento actual: el sistema acepta el nombre largo sin validación
    expect(mensaje).to.be.oneOf(['Contacto agregado con éxito', 'Error al guardar el contacto']);
  });
});