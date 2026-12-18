function formatTable(headers, rows) {
  const widths = headers.map((header, index) => {
    return rows.reduce((width, row) => Math.max(width, String(row[index]).length), header.length);
  });
  const renderRow = (row) =>
    row.map((cell, index) => String(cell).padEnd(widths[index])).join(" | ");
  const separator = widths.map((width) => "-".repeat(width)).join("-|-");
  return [renderRow(headers), separator].concat(rows.map(renderRow)).join("\n");
}

export default formatTable;
