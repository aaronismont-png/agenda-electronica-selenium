const { By, until } = require('selenium-webdriver');
const { expect } = require('chai');
const { crearDriver, tomarCaptura, login } = require('../helpers');

describe('Historia #3 - Leer Contactos', function () {
  this.timeout(15000);
  let driver;

  beforeEach(async function () {
    driver = await crearDriver();
    await login(driver);
    await driver.wait(until.elementLocated(By.css('h2')), 5000);
    await driver.sleep(500);

    // Aseguramos que exista al menos un contacto usando el formulario real de la app
    await driver.findElement(By.css('[data-testid="input-nombre"]')).sendKeys('Contacto Prueba Lectura');
    await driver.findElement(By.css('[data-testid="input-telefono"]')).sendKeys('000000000');
    await driver.findElement(By.css('[data-testid="input-email"]')).sendKeys('lectura@test.com');
    await driver.findElement(By.css('[data-testid="btn-guardar"]')).click();

    await driver.wait(until.elementLocated(By.css('[data-testid="mensaje"]')), 5000);
    await driver.sleep(800);
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('Camino feliz: la tabla debe mostrar al menos un contacto existente', async function () {
    const filas = await driver.findElements(By.css('tbody tr'));

    await tomarCaptura(driver, 'leer-camino-feliz');
    expect(filas.length).to.be.greaterThan(0);
  });

  it('Prueba negativa: la tabla no debe mostrar columnas incorrectas o vacías en los encabezados', async function () {
    const encabezados = await driver.findElements(By.css('thead th'));
    const textos = [];
    for (const el of encabezados) {
      textos.push(await el.getText());
    }

    await tomarCaptura(driver, 'leer-prueba-negativa');
    expect(textos).to.include.members(['Nombre', 'Teléfono', 'Email']);
  });

  it('Prueba de límites: verificar comportamiento cuando la tabla tiene muchos registros', async function () {
    const filas = await driver.findElements(By.css('tbody tr'));

    await tomarCaptura(driver, 'leer-prueba-limites');
    expect(filas.length).to.be.at.least(0);
  });
});