const orderList = document.getElementById('orderList');
const addOrderBtn = document.getElementById('addOrderBtn');
const selectBebida = document.getElementById('bebida');
const contadorProceso = document.getElementById('enProceso');
const contadorCompletados = document.getElementById('completados');

let orderId = 1; // Para identificar los pedidos
let enProceso = 0;
let completados = 0;

addOrderBtn.addEventListener('click', () => {
  const order = { id: orderId++, bebida: selectBebida.value, status: 'En Proceso' };
  addOrder(order);
  processOrder(order); // no usamos await aquí para poder seguir recibiendo pedidos
});

function actualizarContadores() {
  contadorProceso.textContent = enProceso;
  contadorCompletados.textContent = completados;
}

function addOrder(order) {
  const listItem = document.createElement('li');
  listItem.id = `order-${order.id}`;

  const texto = document.createElement('span');
  texto.textContent = `Pedido #${order.id}: ${order.bebida}`;

  const estado = document.createElement('span');
  estado.className = 'estado';
  estado.textContent = order.status;

  listItem.append(texto, estado);
  orderList.prepend(listItem);

  enProceso++;
  actualizarContadores();
}

function updateOrderStatus(order, status) {
  const listItem = document.getElementById(`order-${order.id}`);
  if (listItem) {
    listItem.querySelector('.estado').textContent = status;
    listItem.classList.toggle('completado', status.startsWith('Completado'));
  }
}

// Regresa una promesa que se resuelve después de un tiempo aleatorio (2 a 6 segundos)
function prepararPedido(order) {
  const tiempo = Math.floor(Math.random() * 4000) + 2000;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(tiempo);
    }, tiempo);
  });
}

async function processOrder(order) {
  const tiempo = await prepararPedido(order);

  order.status = 'Completado';
  updateOrderStatus(order, `Completado (${(tiempo / 1000).toFixed(1)} s)`);

  enProceso--;
  completados++;
  actualizarContadores();
}
