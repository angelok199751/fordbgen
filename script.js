// ==== Елементи ====
const columnsContainer = document.getElementById('columnsContainer');
const addColumnBtn = document.getElementById('addColumnBtn');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const tableContainer = document.getElementById('tableContainer');
const rowCountInput = document.getElementById('rowCount');
const rowCountLabel = document.getElementById('rowCountLabel');

let columns = [];

// ==== Додати стовпець ====
function addColumn(name = '', type = 'text') {
  const column = { name, type };
  columns.push(column);

  const div = document.createElement('div');
  div.className = 'column';

  div.innerHTML = `
    <input type="text" placeholder="Назва стовпця" value="${name}">
    <label><input type="radio" name="type${columns.length-1}" value="id" ${type==='id'?'checked':''}> ID</label>
    <label><input type="radio" name="type${columns.length-1}" value="fio" ${type==='fio'?'checked':''}> ПIБ</label>
    <label><input type="radio" name="type${columns.length-1}" value="phone" ${type==='phone'?'checked':''}> Телефон</label>
    <label><input type="radio" name="type${columns.length-1}" value="email" ${type==='email'?'checked':''}> Email</label>
    <label><input type="radio" name="type${columns.length-1}" value="address" ${type==='address'?'checked':''}> Адреса</label>
    <label><input type="radio" name="type${columns.length-1}" value="subject" ${type==='subject'?'checked':''}> Предмет</label>
    <label><input type="radio" name="type${columns.length-1}" value="grade" ${type==='grade'?'checked':''}> Оцінка</label>
    <label><input type="radio" name="type${columns.length-1}" value="number" ${type==='number'?'checked':''}> Число</label>
    <label><input type="radio" name="type${columns.length-1}" value="text" ${type==='text'?'checked':''}> Текст</label>
    <label><input type="radio" name="type${columns.length-1}" value="randName" ${type==='randName'?'checked':''}> Назва</label>
    <label><input type="radio" name="type${columns.length-1}" value="randDesc" ${type==='randDesc'?'checked':''}> Опис</label>
    <button class="removeColBtn">Видалити</button>
  `;

  columnsContainer.appendChild(div);

  div.querySelector('input[type=text]').addEventListener('input', e => column.name = e.target.value);
  div.querySelectorAll('input[type=radio]').forEach(radio => {
    radio.addEventListener('change', e => column.type = e.target.value);
  });
  div.querySelector('.removeColBtn').addEventListener('click', () => {
    columnsContainer.removeChild(div);
    columns = columns.filter(c => c !== column);
  });
}

// ==== Генерація даних ====
function randomString(len=5) {
  const letters = 'абвгґдеєжзиіїйклмнопрстуфхцчшщьюя';
  return Array.from({length: len}, () => letters[Math.floor(Math.random()*letters.length)]).join('');
}
function randomWords(count=3) {
  return Array.from({length: count}, () => randomString(3+Math.floor(Math.random()*4))).join(' ');
}
function randomNumber(min=0, max=100) {
  return Math.floor(Math.random()*(max-min+1))+min;
}
function randomFIO() {
  const names = ['Олександр','Марія','Іван','Анна','Петро','Катерина','Сергій','Юлія'];
  const surnames = ['Шевченко','Коваль','Бондар','Ткач','Мельник','Левченко','Кравченко'];
  return `${surnames[Math.floor(Math.random()*surnames.length)]} ${names[Math.floor(Math.random()*names.length)]}`;
}
function randomPhone() {
  return '+380'+(900+Math.floor(Math.random()*100))+'-'+Math.floor(Math.random()*100)+'-'+Math.floor(Math.random()*100);
}
function randomEmail() {
  return 'user'+Math.floor(Math.random()*1000)+'@mail.com';
}
function randomAddress() {
  return randomNumber(1,100)+' вул. '+randomString(5);
}
function randomSubject() {
  const subj = ['Математика','Фізика','Інформатика','Хімія','Біологія'];
  return subj[Math.floor(Math.random()*subj.length)];
}
function randomGrade() {
  return Math.ceil(Math.random()*12);
}
function randomTitle() {
  return randomWords(2);
}
function randomDesc() {
  return randomWords(3+Math.floor(Math.random()*3));
}

function generateTable() {
  const rows = parseInt(rowCountInput.value);
  tableContainer.innerHTML = '';
  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const trHead = document.createElement('tr');
  columns.forEach(c => {
    const th = document.createElement('th');
    th.textContent = c.name;
    trHead.appendChild(th);
  });
  thead.appendChild(trHead);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  for(let i=0;i<rows;i++) {
    const tr = document.createElement('tr');
    columns.forEach(c => {
      const td = document.createElement('td');
      switch(c.type) {
        case 'id': td.textContent = i+1; break;
        case 'fio': td.textContent = randomFIO(); break;
        case 'phone': td.textContent = randomPhone(); break;
        case 'email': td.textContent = randomEmail(); break;
        case 'address': td.textContent = randomAddress(); break;
        case 'subject': td.textContent = randomSubject(); break;
        case 'grade': td.textContent = randomGrade(); break;
        case 'number': td.textContent = randomNumber(); break;
        case 'text': td.textContent = randomWords(2); break;
        case 'randName': td.textContent = randomTitle(); break;
        case 'randDesc': td.textContent = randomDesc(); break;
      }
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  tableContainer.appendChild(table);
}

function downloadCSV() {
  if(columns.length===0) return;
  let csv = columns.map(c=>c.name).join(',')+'\n';
  const rows = tableContainer.querySelectorAll('tbody tr');
  rows.forEach(tr => {
    const cells = tr.querySelectorAll('td');
    const row = Array.from(cells).map(td=>td.textContent).join(',');
    csv += row+'\n';
  });
  const blob = new Blob([csv],{type:'text/csv'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'data.csv';
  a.click();
}

// ==== Ініціалізація ====
addColumn();
addColumn();
addColumnBtn.addEventListener('click', ()=>addColumn());
generateBtn.addEventListener('click', generateTable);
downloadBtn.addEventListener('click', downloadCSV);
rowCountInput.addEventListener('input', () => {
  const val = Math.round(rowCountInput.value);
  rowCountLabel.textContent = val;
});
