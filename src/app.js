import os from "os";

// Práctica 1 de registro

function registroSistema() {
  console.log("=== Inicio del sistema ===");
  console.time("ProcesoPrincipal");

  function accesoUsuario(usuario) {
    console.count(`Acceso de usuario ${usuario}`);
  }

  accesoUsuario("Carlos");
  accesoUsuario("Ana");
  accesoUsuario("Carlos");

  console.warn(" Capacidad de usuarios alcanzando el límite");
  console.error(" Error: No se pudo conectar a la base de datos");

  const usuarios = [
    { nombre: "Carlos", rol: "Admin" },
    { nombre: "Ana", rol: "User" }
  ];
  console.table(usuarios);

  console.timeEnd("ProcesoPrincipal");
  console.log("=== Fin del sistema ===");
}

// Práctica 2

function iniciarCLI() {
  console.log("Bienvenido a la CLI de ejemplo");
  console.log("Comandos disponibles: hola, tiempo, salir");

  process.stdin.setEncoding("utf-8");

  process.stdin.on("data", (data) => {
    const input = data.trim().toLowerCase();

    switch (input) {
      case "hola":
        console.log("¡Hola! ¿Cómo estás?");
        break;
      case "tiempo":
        console.log(`Tiempo activo: ${process.uptime().toFixed(2)} segundos`);
        break;
      case "salir":
        console.log("Saliendo...");
        process.exit(0);
      default:
        console.log("Comando no reconocido");
    }
    process.stdout.write("Ingresa un nuevo comando: ");
  });
}

// Práctica 3 - Monitor

function monitorSistema() {
  setInterval(() => {
    console.clear();
    console.log("🖥 Monitor de Sistema");
    console.log("===========================");
    console.log(`Sistema: ${os.platform()} (${os.arch()})`);
    console.log(`CPU: ${os.cpus()[0].model}`);
    console.log(`Cores: ${os.cpus().length}`);
    console.log(`Memoria Libre: ${(os.freemem() / (1024 * 1024)).toFixed(2)} MB`);
    console.log(`Memoria Total: ${(os.totalmem() / (1024 * 1024)).toFixed(2)} MB`);
    console.log(`Uptime: ${(os.uptime() / 60).toFixed(2)} minutos`);
    console.log(`Usuario: ${os.userInfo().username}`);
    console.log("===========================\n");
  }, 5000);
}

// Menú principal

console.log("Proyecto System-analitics");
console.log("Opciones disponibles:");
console.log("1. Registro del Sistema");
console.log("2. CLI");
console.log("3. Monitor del Sistema");

process.stdin.setEncoding("utf-8");
process.stdin.on("data", (data) => {
  const opcion = data.trim();

  switch (opcion) {
    case "1":
      registroSistema();
      break;
    case "2":
      iniciarCLI();
      break;
    case "3":
      monitorSistema();
      break;
  }
});