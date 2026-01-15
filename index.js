const { agregarCita, listarCitas } = require('./operaciones');

const [,, comando, ...args] = process.argv;

async function main() {
  try {
    if (comando === 'registrar') {
      const [nombre, edad, animal, color, enfermedad] = args;
      if (!nombre || !edad || !animal || !color || !enfermedad) {
        console.log('Uso: node index.js registrar <nombre> <edad> <animal> <color> <enfermedad>');
        return;
      }

      const cita = {
        nombre,
        edad: Number.isNaN(Number(edad)) ? edad : Number(edad),
        animal,
        color,
        enfermedad,
        fecha: new Date().toISOString(),
      };

      await agregarCita(cita);
      console.log('Cita registrada:', cita);
      return;
    }

    if (comando === 'leer' || comando === 'listar') {
      const citas = await listarCitas();
      if (!citas.length) {
        console.log('No hay citas registradas.');
        return;
      }
      console.log('Citas registradas:');
      citas.forEach((cita, index) => {
        console.log(`${index + 1}. ${cita.nombre} (${cita.animal}) - ${cita.enfermedad}`);
      });
      return;
    }

    console.log('Comandos disponibles:');
    console.log('  registrar <nombre> <edad> <animal> <color> <enfermedad>');
    console.log('  leer');
  } catch (error) {
    console.error('Ocurrio un error:', error.message);
  }
}

main();
