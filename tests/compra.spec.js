const { test, expect } = require('@playwright/test');

test('Flujo completo de compra en JPetStore', async ({ page }) => {
  // 1️⃣ Ir a la página principal
  await page.goto('https://jpetstore.aspectran.com/');

  // 2️⃣ Login
  await page.click('text=Sign In');
  await page.fill('input[name="username"]', 'j2ee');
  await page.fill('input[name="password"]', 'j2ee');
  await page.click('button:has-text("Login")');

  // 3️⃣ Verificar login correcto
  await expect(page.locator('text=Welcome')).toBeVisible();

  // 4️⃣ Ir a la categoría “Fish”
  await page.click('a:has-text("Fish")');

  // 5️⃣ Seleccionar producto FI-SW-01 (Angelfish)
  await page.click('a:has-text("FI-SW-01")');

  // 6️⃣ Agregar al carrito
  await page.click('a:has-text("Add to Cart")');

  // 7️⃣ Proceder al checkout
  await page.click('a:has-text("Proceed to Checkout")');

  // 8️⃣ Llenar el formulario de facturación
  await page.fill('input[name="billFirstName"]', 'Santiago');
  await page.fill('input[name="billLastName"]', 'Guarin');
  await page.fill('input[name="billAddress1"]', 'Calle 892 # 73');
  await page.fill('input[name="billAddress2"]', 'Apto 182 - 2');
  await page.fill('input[name="billCity"]', 'Santa Marta');
  await page.fill('input[name="billState"]', 'Sucre');
  await page.fill('input[name="billCountry"]', 'Colombia');

  // 👇 Aquí corregimos el ZIP (selector correcto)
  const zipInput = page.locator('input[name="billZip"]');
  await zipInput.click({ clickCount: 3 });
  await page.keyboard.press('Backspace');
  await zipInput.type('521');
  await expect(zipInput).toHaveValue('521');

  // 9️⃣ Continuar al resumen del pedido
  await page.click('button:has-text("Continue")');

  // 🔟 Confirmar pedido
  await page.click('a:has-text("Confirm")');

  // 11️⃣ Verificar confirmación final
  const confirmation = page.locator('h2');
  await expect(confirmation).toHaveText('Thank you, your order has been submitted.');

  // 12️⃣ Captura de evidencia
  await page.screenshot({ path: 'compra_exitosa.png', fullPage: true });

  console.log('✅ Compra completada exitosamente');
});

