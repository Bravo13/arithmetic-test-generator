export default function generateExamples({ maxResult, operations, numberFormat, operationFormat, count }) {
  let items = [];
  for(let i = 0; i < count; i++) {
    let operation;
    let item;

    if( operations === 'mixed' ) {
      operation = Math.random() > 0.5 ? 'add' : 'sub';
    } else {
      operation = operations;
    }

    const a = Math.floor(Math.random() * maxResult);
    if (a === 0) {
      i--; // повторити, якщо a = 0
      continue;
    }

    if (operation === 'add') {
      const b = Math.floor(Math.random() * (maxResult - a));

      if( b == 0 ) {
        i--; // повторити, якщо одне з чисел 0
        continue;
      }

      item = {
        a: a,
        b: b,
        operation: '+'
      };
    } else if (operation === 'sub') {
      const b = Math.floor(Math.random() * a);

      if( b == 0 ) {
        i--; // повторити, якщо одне з чисел 0
        continue;
      }

      item = {
        a: a,
        b: b,
        operation: '-'
      };
    }

    items.push(item);
  }
  
  return items;
}