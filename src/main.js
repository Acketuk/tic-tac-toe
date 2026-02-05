const main = document.querySelector('main');
const gridContainer = document.createElement('div');

gridContainer.id = 'cellContainer';

const cells = Array.from({ length: 9 }, (_, index) => {
  const cell = document.createElement('span');
  cell.className = 'cell';
  cell.textContent = String(++index);
  return cell;
});

cells.forEach(function (el) {
    gridContainer.appendChild(el);
});

main.appendChild(gridContainer);

console.log(main)
 