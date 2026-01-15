const fs = require('fs/promises');
const path = require('path');

const citasPath = path.join(__dirname, 'citas.json');

async function leerCitas() {
  try {
    const data = await fs.readFile(citasPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

async function guardarCitas(citas) {
  const contenido = JSON.stringify(citas, null, 2);
  await fs.writeFile(citasPath, contenido, 'utf8');
}

async function listarCitas() {
  return leerCitas();
}

async function agregarCita(cita) {
  const citas = await leerCitas();
  citas.push(cita);
  await guardarCitas(citas);
  return cita;
}

module.exports = {
  agregarCita,
  listarCitas,
};
