// Agrega esto en tu Google Apps Script ("Motor Acervo Abejos")
const shConciertos = ss.getSheetByName('Conciertos');
const conciertos = shConciertos ? sheetToObjects_(shConciertos) : [];

function getOrCreateConciertosSheet_(ss) {
  let sh = ss.getSheetByName('Conciertos');
  if (!sh) {
    sh = ss.insertSheet('Conciertos');
    sh.appendRow([
      'ID_Concierto', 'Artista', 'Gira', 'Venue', 'Fecha',
      'Hora', 'Acabado', 'Imagen_URL', 'Setlist', 'Registrado_Por', 'Actualizado_En'
    ]);
  }
  return sh;
}
