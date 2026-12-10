const $ = (id) => document.getElementById(id);

const pantallas = ["segmento1", "segmento2", "segmento3"];
function navegar() {
  const destino = location.hash.slice(1);
  const activa = pantallas.includes(destino) ? destino : pantallas[0];
  pantallas.forEach(id => $(id).hidden = id !== activa);
  document.querySelectorAll("nav a").forEach(a => {
    if (a.hash === "#" + activa) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}
window.addEventListener("hashchange", navegar);
navegar();

let tiendaElegida1 = "Puesto 14 - Avícola Santa Rosa (S/ 9.50 / kg)";

document.querySelectorAll(".item-bodega").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".item-bodega").forEach(b => b.classList.remove("activo"));
    btn.classList.add("activo");
    tiendaElegida1 = btn.dataset.nombre + " (" + btn.dataset.precio + ")";
    $("estado1").textContent = "Seleccionada: " + tiendaElegida1;
    $("confirmar1").disabled = false;
  });
});

$("form1").addEventListener("submit", e => {
  e.preventDefault();
  const prod = $("busqueda1").value.trim() || "pollo";
  $("tituloS1").textContent = "Bodegas y puestos cercanos con " + prod;
  $("estado1").textContent = "Resultados actualizados para " + prod + ".";
  $("confirmar1").disabled = false;
});

$("confirmar1").addEventListener("click", () => {
  $("estado1").textContent = "Tienda confirmada: " + tiendaElegida1 + ".";
  $("confirmar1").disabled = true;
});

$("cancelar1").addEventListener("click", () => {
  $("estado1").textContent = "Opción cancelada por lejanía. Selecciona otra tienda cercana.";
  $("confirmar1").disabled = false;
});

$("form2").addEventListener("submit", e => {
  e.preventDefault();
  const plato = $("plato2").value.trim() || "Lomo saltado";
  const personas = Math.max(1, Number($("personas2").value) || 20);
  const totalCalculado = Math.round((personas / 20) * 99);
  $("insumos2").textContent = "Stock disponible: cebolla, tomate, pollo (proporción para " + personas + " personas - " + plato + ").";
  $("total2").textContent = "Total: " + totalCalculado + " soles";
  $("estado2").textContent = "Stock y presupuesto actualizados.";
  $("confirmar2").disabled = false;
  $("cancelar2").hidden = true;
});

$("confirmar2").addEventListener("click", () => {
  $("estado2").textContent = "Pedido confirmado en Tienda Bodega Upcina (" + $("total2").textContent + ").";
  $("confirmar2").disabled = true;
  $("cancelar2").hidden = false;
});

$("modificar2").addEventListener("click", () => {
  $("personas2").focus();
  $("estado2").textContent = "Ajusta la cantidad de personas y presiona Calcular insumos.";
});

$("cancelar2").addEventListener("click", () => {
  $("estado2").textContent = "Pedido cancelado.";
  $("confirmar2").disabled = false;
  $("cancelar2").hidden = true;
});

$("btnVoz").addEventListener("click", () => {
  $("busqueda3").value = "zanahorias";
  $("promptVoz").textContent = "Voz escuchada: Quiero buscar zanahorias.";
  $("estado3").textContent = "Búsqueda exitosa: elige una de las 2 tiendas cercanas.";
});

$("form3").addEventListener("submit", e => {
  e.preventDefault();
  const alimento = $("busqueda3").value.trim() || "zanahorias";
  document.querySelectorAll(".nombre-alimento").forEach(el => {
    el.textContent = alimento.charAt(0).toUpperCase() + alimento.slice(1);
  });
  $("estado3").textContent = "Búsqueda exitosa para " + alimento + ".";
});

document.querySelectorAll(".btn-elegir").forEach(btn => {
  btn.addEventListener("click", () => {
    const alimento = $("busqueda3").value.trim() || "Zanahorias";
    $("paso3").textContent = "Paso 2 de 2 · Pedido confirmado";
    $("estado3").textContent = "Pedido registrado: " + alimento + " en Tienda " + btn.dataset.tienda + ".";
  });
});

$("corregir3").addEventListener("click", () => {
  $("paso3").textContent = "Paso 1 de 2 · Buscar alimento";
  $("estado3").textContent = "Escribe o dicta otro alimento para buscar nuevamente.";
  $("busqueda3").focus();
});
