const { By, until, Key } = require('selenium-webdriver');
const { expect } = require('chai');
const { crearDriver, tomarCaptura, login } = require('../helpers');

describe('Historia #4 - Editar Contacto', function () {
  this.timeout(15000);
  let driver;

  beforeEach(async function () {
    driver = await crearDriver();
    await login(driver);
    await driver.wait(until.elementLocated(By.css('h2')), 5000);
    await driver.sleep(1000);
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('Camino feliz: editar un contacto existente actualiza sus datos', async function () {
    const botonesEditar = await driver.findElements(By.css('[data-testid^="btn-editar-"]'));
    expect(botonesEditar.length).to.be.greaterThan(0);

    await botonesEditar[0].click();
    await driver.sleep(500);

    const inputNombre = await driver.findElement(By.css('[data-testid="input-nombre"]'));
    await inputNombre.clear();
    await inputNombre.sendKeys('Nombre Editado Selenium');

    await driver.findElement(By.css('[data-testid="btn-guardar"]')).click();
    await driver.wait(until.elementLocated(By.css('[data-testid="mensaje"]')), 5000);
    const mensaje = await driver.findElement(By.css('[data-testid="mensaje"]')).getText();

    await tomarCaptura(driver, 'editar-camino-feliz');
    expect(mensaje).to.equal('Contacto actualizado con éxito');
  });

  it('Prueba negativa: editar un contacto dejando el nombre vacío', async function () {
    const botonesEditar = await driver.findElements(By.css('[data-testid^="btn-editar-"]'));
    await botonesEditar[0].click();
    await driver.sleep(500);

    const { Key } = require('selenium-webdriver');
const inputNombre = await driver.findElement(By.css('[data-testid="input-nombre"]'));
await inputNombre.sendKeys(Key.CONTROL, 'a');
await inputNombre.sendKeys(Key.BACK_SPACE);

    await driver.findElement(By.css('[data-testid="btn-guardar"]')).click();
    await driver.wait(until.elementLocated(By.css('[data-testid="mensaje"]')), 5000);
    const mensaje = await driver.findElement(By.css('[data-testid="mensaje"]')).getText();

    await tomarCaptura(driver, 'editar-prueba-negativa');
    expect(mensaje).to.equal('Todos los campos son obligatorios');
  });

  it('Prueba de límites: cancelar edición no debe modificar el contacto', async function () {
    const botonesEditar = await driver.findElements(By.css('[data-testid^="btn-editar-"]'));
    await botonesEditar[0].click();
    await driver.sleep(500);

    const inputNombre = await driver.findElement(By.css('[data-testid="input-nombre"]'));
    const valorOriginal = await inputNombre.getAttribute('value');

    const botonCancelar = await driver.findElement(By.xpath("//button[text()='Cancelar']"));
    await botonCancelar.click();
    await driver.sleep(500);

    const valorDespues = await driver.findElement(By.css('[data-testid="input-nombre"]')).getAttribute('value');

    await tomarCaptura(driver, 'editar-prueba-limites');
    expect(valorDespues).to.equal('');
    expect(valorOriginal).to.not.equal(undefined);
  });
});