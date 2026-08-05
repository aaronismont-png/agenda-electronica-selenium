const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const fs = require('fs');
const path = require('path');

async function crearDriver() {
  const options = new chrome.Options();
  options.addArguments('--start-maximized');
  return await new Builder().forBrowser('chrome').setChromeOptions(options).build();
}

async function tomarCaptura(driver, nombre) {
  const carpeta = path.join(__dirname, 'capturas');
  if (!fs.existsSync(carpeta)) {
    fs.mkdirSync(carpeta);
  }
  const imagen = await driver.takeScreenshot();
  const rutaArchivo = path.join(carpeta, `${nombre}.png`);
  fs.writeFileSync(rutaArchivo, imagen, 'base64');
  return rutaArchivo;
}

async function login(driver, usuario = 'admin', contrasena = '1234') {
  const { By } = require('selenium-webdriver');
  await driver.get('http://localhost:3001');
  await driver.findElement(By.css('[data-testid="input-usuario"]')).sendKeys(usuario);
  await driver.findElement(By.css('[data-testid="input-contrasena"]')).sendKeys(contrasena);
  await driver.findElement(By.css('[data-testid="btn-login"]')).click();
}

module.exports = { crearDriver, tomarCaptura, login };