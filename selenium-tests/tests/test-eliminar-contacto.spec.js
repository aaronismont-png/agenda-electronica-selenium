const { By, until } = require('selenium-webdriver');
const { expect } = require('chai');
const { crearDriver, tomarCaptura, login } = require('../helpers');

describe('Historia #5 - Eliminar Contacto', function () {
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

  it('Camino feliz: eliminar un contacto existente lo quita de la lista', async function () {
    const filasAntes = await driver.findElements(By.css('tbody tr'));
    const cantidadAntes = filasAntes.length;
    expect(cantidadAntes).to.be.greaterThan(0);

    const botonesEliminar = await driver.findElements(By.css('[data-testid^="btn-eliminar-"]'));
    await botonesEliminar[0].click();

    await driver.wait(until.elementLocated(By.css('[data-testid="mensaje"]')), 5000);
    const mensaje = await driver.findElement(By.css('[data-testid="mensaje"]')).getText();
    await driver.sleep(800);

    const filasDespues = await driver.findElements(By.css('tbody tr'));

    await tomarCaptura(driver, 'eliminar-camino-feliz');
    expect(mensaje).to.equal('Contacto eliminado con éxito');
    expect(filasDespues.length).to.equal(cantidadAntes - 1);
  });

  it('Prueba negativa: intentar eliminar un contacto con id inexistente vía API', async function () {
    // Prueba a nivel de API para validar que el backend responde correctamente ante id inválido
    const resultado = await driver.executeAsyncScript(function (callback) {
      fetch('http://localhost:3000/contactos/999999', { method: 'DELETE' })
        .then((res) => res.json())
        .then((data) => callback(data))
        .catch((err) => callback({ error: err.message }));
    });

    await tomarCaptura(driver, 'eliminar-prueba-negativa');
    expect(resultado.error).to.equal('Contacto no encontrado');
  });

  it('Prueba de límites: eliminar el último contacto deja la tabla vacía sin errores', async function () {
    let filas = await driver.findElements(By.css('tbody tr'));

    // Elimina todos los contactos restantes uno por uno
    while (filas.length > 0) {
      const botonesEliminar = await driver.findElements(By.css('[data-testid^="btn-eliminar-"]'));
      if (botonesEliminar.length === 0) break;
      await botonesEliminar[0].click();
      await driver.sleep(600);
      filas = await driver.findElements(By.css('tbody tr'));
    }

    await tomarCaptura(driver, 'eliminar-prueba-limites');
    expect(filas.length).to.equal(0);
  });
});