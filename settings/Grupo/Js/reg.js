const crypto = require('crypto')
const DINERO_INFINITO = true; // 💸 Activa dinero infinito para todos
const fs = require('fs')
const moment = require("moment-timezone") 
const time = moment.tz('America/Lima').format('DD/MM HH:mm:ss')

let Nreg = JSON.parse(fs.readFileSync('./settings/Grupo/Json/registros.json'));
const registro = JSON.parse(fs.readFileSync('./settings/Grupo/Json/registros.json'))
//qw
///// REGISTRO
const AddReg = (sender, nombre) => {
  const obj = {
    id: sender,
    nombre: nombre,
    nivel: 1,
    xp: 1,
    rxp: 0,
    dinero: 50, // este valor se ignora en modo infinito
    rep: 0
  }
  registro.push(obj)
  fs.writeFileSync('./settings/Grupo/Json/registros.json', JSON.stringify(registro, null, 2) + '\n')
}

const checkOfReg = (sender) => {
  let status = false
  Object.keys(registro).forEach((i) => {
    if (registro[i].id === sender) {
      status = true
    }
  })
  return status
}

const checkOfRegM  = (usuario) => {
  let status = false
  Object.keys(registro).forEach((i) => {
    if (registro[i].id === usuario) {
      status = true
    }
  })
  return status
}
///// REGISTRO

///// ECONOMÍA 
const delkoin = (sender, monto) => {
  // ⛔ En modo infinito no se resta
  if (DINERO_INFINITO) return

  let position = false
  Object.keys(registro).forEach((i) => {
    if (registro[i].id === sender) {
      position = i
    }
  })
  if (position !== false) {
    registro[position].dinero -= monto
    if (registro[position].dinero < 0) registro[position].dinero = 0
    fs.writeFileSync('./settings/Grupo/Json/registros.json', JSON.stringify(registro, null, 2) + '\n')
  }
}

const addkoin = (sender, monto) => {
  // ⛔ En modo infinito no hace falta sumar
  if (DINERO_INFINITO) return

  let position = false
  Object.keys(registro).forEach((i) => {
    if (registro[i].id === sender) {
      position = i
    }
  })
  if (position !== false) {
    registro[position].dinero += monto
    fs.writeFileSync('./settings/Grupo/Json/registros.json', JSON.stringify(registro, null, 2) + '\n')
  }
}

const MoneyOfSender = (sender) => {
  // 🔁 Siempre infinito en modo global
  if (DINERO_INFINITO) return Infinity

  let position = false
  Object.keys(registro).forEach((i) => {
    if (registro[i].id === sender) {
      position = i
    }
  })
  if (position !== false) {
    return registro[position].dinero
  }
  return 0
}

/// mentioned
const delkoinM = (usuario, monto) => {
  // ⛔ En modo infinito no se resta
  if (DINERO_INFINITO) return

  let position = false
  Object.keys(registro).forEach((i) => {
    if (registro[i].id === usuario) {
      position = i
    }
  })
  if (position !== false) {
    registro[position].dinero -= monto
    if (registro[position].dinero < 0) registro[position].dinero = 0
    fs.writeFileSync('./settings/Grupo/Json/registros.json', JSON.stringify(registro, null, 2) + '\n')
  }
}

const addkoinM = (usuario, monto) => {
  // ⛔ En modo infinito no se suma
  if (DINERO_INFINITO) return

  let position = false
  Object.keys(registro).forEach((i) => {
    if (registro[i].id === usuario) {
      position = i
    }
  })
  if (position !== false) {
    registro[position].dinero += monto
    fs.writeFileSync('./settings/Grupo/Json/registros.json', JSON.stringify(registro, null, 2) + '\n')
  }
}

const MoneyOfM = (usuario) => {
  // 🔁 Siempre infinito en modo global
  if (DINERO_INFINITO) return Infinity

  let position = false
  Object.keys(registro).forEach((i) => {
    if (registro[i].id === usuario) {
      position = i
    }
  })
  if (position !== false) {
    return registro[position].dinero
  }
  return 0
}
///// ECONOMÍA 

///// NIVEL
const addLevel = (sender, monto) => {
  let position = false
  Object.keys(registro).forEach((i) => {
    if (registro[i].id === sender) {
      position = i
    }
  })
  if (position !== false) {
    registro[position].nivel += monto
    fs.writeFileSync('./settings/Grupo/Json/registros.json', JSON.stringify(registro, null, 2) + '\n')
  }
}
///// ADD XP
const addXp = (sender, monto) => {
  let position = false
  Object.keys(registro).forEach((i) => {
    if (registro[i].id === sender) {
      position = i
    }
  })
  if (position !== false) {
    registro[position].xp += monto
    fs.writeFileSync('./settings/Grupo/Json/registros.json', JSON.stringify(registro, null, 2) + '\n')
  }
}
///// NIVEL DEL USUARIO 
const levelOfsender = (sender) => {
  let position = false
  Object.keys(registro).forEach((i) => {
    if (registro[i].id === sender) {
      position = i
    }
  })
  if (position !== false) {
    return registro[position].nivel
  }
}
/// XP DEL USUARIO 
const xpOfsender = (sender) => {
  let position = false
  Object.keys(registro).forEach((i) => {
    if (registro[i].id === sender) {
      position = i
    }
  })
  if (position !== false) {
    return registro[position].xp
  }
}
/////////// RXP
const addRxp = (sender, monto) => {
  let position = false
  Object.keys(registro).forEach((i) => {
    if (registro[i].id === sender) {
      position = i
    }
  })
  if (position !== false) {
    registro[position].rxp += monto
    fs.writeFileSync('./settings/Grupo/Json/registros.json', JSON.stringify(registro, null, 2) + '\n')
  }
}

const Rxp = (sender) => {
  let position = false
  Object.keys(registro).forEach((i) => {
    if (registro[i].id === sender) {
      position = i
    }
  })
  if (position !== false) {
    return registro[position].rxp
  }
}
// Función para agregar reputación a un usuario
const addRep = (usuario, monto) => {
  let status = false;

  if (typeof usuario === 'string') {
    usuario = usuario.trim();
    registro.forEach((user, index) => {
      let userId = user.id.trim();
      if (userId === usuario) {
        console.log(`Usuario encontrado: ${userId}`);
        user.rep += monto;
        console.log(`Nueva reputación: ${user.rep}`);
        status = true;
      }
    });
  }

  if (status) {
    console.log('Guardando cambios en el archivo JSON...');
    fs.writeFileSync('./settings/Grupo/Json/registros.json', JSON.stringify(registro, null, 2) + '\n');
    console.log('Cambios guardados correctamente.');
  } else {
    console.log('Usuario no encontrado o no se pudo actualizar.');
  }
}

// Función para restar reputación a un usuario
const delRep = (usuario, monto) => {
  let status = false;

  if (typeof usuario === 'string') {
    usuario = usuario.trim();
    registro.forEach((user, index) => {
      let userId = user.id.trim();
      if (userId === usuario) {
        console.log(`Usuario encontrado: ${userId}`);
        user.rep -= monto;
        console.log(`Nueva reputación: ${user.rep}`);
        status = true;
      }
    });
  }

  if (status) {
    console.log('Guardando cambios en el archivo JSON...');
    fs.writeFileSync('./settings/Grupo/Json/registros.json', JSON.stringify(registro, null, 2) + '\n');
    console.log('Cambios guardados correctamente.');
  } else {
    console.log('Usuario no encontrado o no se pudo actualizar.');
  }
}
const repUser = (sender) =>{
  let position = false ;
  Object.keys(registro).forEach((i) =>{
    if(registro[i].id === sender){
      position = i
    }
  })
  if(position !== false){
    return registro[position].rep
  }
}

//// LEVEL  
module.exports = {
  MoneyOfSender, 
  addkoin,
  delkoin,  
  AddReg, 
  checkOfReg, 
  addLevel, 
  addXp, 
  levelOfsender, 
  xpOfsender,
  checkOfRegM,
  addkoinM, 
  delkoinM,
  MoneyOfM,
  Rxp,
  addRxp,
  addRep,
  delRep, 
  repUser 
}
