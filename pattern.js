const ROWS = 6;

for (let row = 0; row < ROWS; row++) {
  let line = "";
  for (let col = 0; col <= row; col++) {
    const value = (row + 1 + col) % 2;
    line += (col > 0 ? " " : "") + value;
  }
  console.log(line);
}
