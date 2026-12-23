import { COLUMNS, ROWS, type Board } from "@/lib";

const DISC_NAMES = { red: "Red", yellow: "Yellow" };

const columns = Array.from({ length: COLUMNS }, (_, column) => column);
const rows = Array.from({ length: ROWS }, (_, row) => row);

export default function BoardTable({ board }: { board: Board }) {
  return (
    <div className="sr-only">
      <table>
        <caption>Discs on the board</caption>
        <thead>
          <tr>
            <th scope="col">Row</th>
            {columns.map((column) => (
              <th key={column} scope="col">
                Column {column + 1}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row}>
              <th scope="row">Row {ROWS - row}</th>
              {columns.map((column) => {
                const disc = board[row * COLUMNS + column];
                return (
                  <td key={column}>{disc ? DISC_NAMES[disc] : "Empty"}</td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
