const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

async function testLoginExitoso() {
  const options = new chrome.Options();
  options.addArguments('--start-maximized');

  const driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .build();

  try {
    await driver.get('http://localhost:3001'); // ajusta el puerto si tu React corre en otro
    await driver.findElement(By.css('[data-testid="input-usuario"]')).sendKeys('admin');
    await driver.findElement(By.css('[data-testid="input-contrasena"]')).sendKeys('1234');
    await driver.findElement(By.css('[data-testid="btn-login"]')).click();

    await driver.wait(until.elementLocated(By.css('h2')), 5000);
    const titulo = await driver.findElement(By.css('h2')).getText();

    if (titulo === 'Contactos') {
      console.log('✅ TEST PASÓ: Login exitoso, se muestra la pantalla de Contactos');
    } else {
      console.log('❌ TEST FALLÓ: No se redirigió correctamente');
    }
  } finally {
    await driver.sleep(2000);
    await driver.quit();
  }
}

testLoginExitoso();