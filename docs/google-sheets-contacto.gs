// Pegar en Google Sheets → Extensiones → Apps Script.
// Guarda cada solicitud de "Quiero que me contacten" como una fila nueva.
// Cambia SECRETO por una palabra larga inventada y usa la misma en Vercel (SHEETS_SECRET).
const SECRETO = "cambia-esta-palabra";

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.secreto !== SECRETO) {
    return ContentService.createTextOutput("no autorizado");
  }
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (hoja.getLastRow() === 0) {
    hoja.appendRow(["Fecha", "Nombre", "Tipo de negocio", "Le interesa", "Teléfono", "Mensaje", "Estado"]);
  }
  hoja.appendRow([new Date(), d.nombre, d.negocio, d.interes, "'" + d.telefono, d.mensaje, "Por contactar"]);
  return ContentService.createTextOutput("ok");
}
