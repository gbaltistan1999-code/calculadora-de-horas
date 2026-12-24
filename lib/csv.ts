/** Download a semicolon-separated CSV, the format Excel in pt-BR opens without an import wizard. */
export function downloadCsv(content: string, filename: string) {
  // The BOM makes Excel read the file as UTF-8 (accents in "Terça", "Sábado").
  const blob = new Blob(["\uFEFF" + content], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
