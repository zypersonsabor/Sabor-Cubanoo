const cantidades = document.querySelectorAll('.cantidad');
const totalDisplay = document.getElementById('total');
const enviarBtn = document.getElementById('enviar');

// Tu enlace de Google Form
const linkGoogleForm = "https://forms.gle/FXMAQSvVavPwHp7t7";

function calcularTotal() {
  let total = 0;
  cantidades.forEach(input => {
    let precio = parseFloat(input.dataset.precio || 0);
    let cantidad = parseInt(input.value || 0);
    total += precio * cantidad;
  });
  totalDisplay.textContent = `$${total.toFixed(2)}`;
  return total.toFixed(2);
}

// Actualiza total cuando cambien cantidades
cantidades.forEach(input => {
  input.addEventListener('input', calcularTotal);
});

// Enviar pedido al Google Form
enviarBtn.addEventListener('click', () => {
  let pedido = [];
  cantidades.forEach(input => {
    if ((parseInt(input.value) || 0) > 0) {
      pedido.push(`${input.dataset.nombre} x${input.value}`);
    }
  });

  const pedidoTexto = encodeURIComponent(pedido.join(', ') + ` | Total: $${calcularTotal()}`);
  // Abre el formulario en otra pestaña
  window.open(linkGoogleForm, "_blank");
});
