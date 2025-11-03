const { test, expect } = require('@playwright/test');

test('Edición del perfil en JPetStore', async ({ page }) => {
  // 1️⃣ Ir a la web
  await page.goto('https://jpetstore.aspectran.com/');

  // 2️⃣ Login
  await page.click('text=Sign In');
  await page.fill('input[name="username"]', 'j2ee');
  await page.fill('input[name="password"]', 'j2ee');
  await page.click('button:has-text("Login")');

  // 3️⃣ Verificar login correcto
  await expect(page.locator('text=Welcome')).toBeVisible();

  // 4️⃣ Ir al menú de perfil (icono usuario)
  await page.click('button:has-text("My Orders")'); // Abre el menú
  await page.click('a:has-text("My Account")');

  // 5️⃣ Editar dos campos
  await page.fill('input[name="account.firstName"]', 'Kevin');
  await page.fill('input[name="account.email"]', 'nuevoemail@example.com');

  // 6️⃣ Guardar cambios
  await page.click('button:has-text("Save Account Information")');

  // 7️⃣ Verificar mensaje de éxito
  const successMessage = page.locator('h3');
  await expect(successMessage).toHaveText('Your account information has been updated.');

  // 8️⃣ Captura de evidencia
  await page.screenshot({ path: 'perfil_actualizado.png', fullPage: true });
});
