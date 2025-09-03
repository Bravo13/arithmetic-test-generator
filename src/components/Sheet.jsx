// src/components/Sheet.jsx
import React from 'react';
import { numberToWords, operationToWord } from '../utils/formatter';

export default function Sheet({ examples, config }) {
  const rowsPerCol = 10;
  const columns = [];
  for (let i = 0; i < examples.length; i += rowsPerCol) {
    columns.push(examples.slice(i, i + rowsPerCol));
  }
  const colCount = columns.length;

  return (
    <div
      className="sheet"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(4, auto)`,
        justifyContent: 'center',
        gap: '1cm'
      }}
    >
      {config.showHints && (
        <div className="hints">
          {/* Зона для підказок */}
        </div>
      )}

      {columns.map((col, ci) => (
        <table key={ci} className="example-column">
          <tbody>
            {col.map((ex, ri) => {
              // Формуємо текст виразу
              const left =
                config.numberFormat === 'digits'
                  ? ex.a
                  : numberToWords(ex.a, config.numberFormat);
              const op =
                config.operationFormat === 'sign'
                  ? ex.operation
                  : operationToWord(ex.operation, config.operationFormat);
              const right =
                config.numberFormat === 'digits'
                  ? ex.b
                  : numberToWords(ex.b, config.numberFormat);
              const expr = `${left} ${op} ${right} = `;

              return (
                <tr key={ri}>
                  {/* Об’єднана клітинка для виразу */}
                  <td
                    style={{
                      whiteSpace: 'normal',
                      overflowWrap: 'break-word',
                      fontFamily: 'inherit'
                    }}
                  >
                    {expr}
                  </td>
                  {/* Порожня клітинка для відповіді */}
                  <td style={{ width: '2cm' }}>_____</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ))}
    </div>
  );
}
