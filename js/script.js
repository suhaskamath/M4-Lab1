let form = document.getElementById('addForm');
let table = document.getElementById('employees');
let empCount = document.getElementById('empCount');

let count = 0;
empCount.innerText = `(${count})`;

form.addEventListener('submit', (e) => {
    e.preventDefault();

    let idValue = document.getElementById('id').value;
    let nameValue = document.getElementById('name').value;
    let extValue = document.getElementById('extension').value;
    let emailValue = document.getElementById('email').value;
    let deptValue = document.getElementById('department').value;

    let row = table.insertRow();

    let cellID = row.insertCell();
    let cellName = row.insertCell();
    let cellExt = row.insertCell();
    let cellEmail = row.insertCell();
    let cellDept = row.insertCell();
    let cellDelete = row.insertCell();

    cellID.appendChild(document.createTextNode(idValue));
    cellName.appendChild(document.createTextNode(nameValue));
    cellExt.appendChild(document.createTextNode(extValue));
    cellEmail.appendChild(document.createTextNode(emailValue));
    cellDept.appendChild(document.createTextNode(deptValue));

    let deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-danger btn-sm delete';
    deleteBtn.appendChild(document.createTextNode('X'));
    cellDelete.appendChild(deleteBtn);

    form.reset();

    document.getElementById('id').focus();

    count++;
    empCount.innerText = `(${count})`;
});

table.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete')) {
        if (confirm('Are you sure you want to delete this employee?')) {
            let rowIndex = e.target.parentElement.parentElement.rowIndex;
            table.deleteRow(rowIndex);
            count--;
            empCount.innerText = `(${count})`;
        }
    }
});
