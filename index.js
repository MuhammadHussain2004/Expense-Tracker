const today = new Date();
let tDate = document.getElementById("currentDate");
tDate.innerText = today.toDateString();

let title = document.getElementById("title");
let cost = document.getElementById("cost");
let category = document.getElementById("category");
let date = document.getElementById("date");
let totalBudget = document.getElementById("totalBudget");
let budget = document.getElementById("budget");
let expensebtn = document.getElementById("expensebtn");
let balance = document.getElementById("balance");
let expense = document.getElementById("expense");
let cancelbtn = document.createElement("button");
cancelbtn.innerHTML = "Cancel";

function resetForm() {
  title.value = "";
  cost.value = "";
  category.value = category[0].value;
  date.value = "";
  expensebtn.innerHTML = "Add Expense";
  expensebtn.onclick = addExpense;
  cancelbtn.remove();
}

function setBudget() {
  if (!/^\d+(\.\d+)?$/.test(totalBudget.value)) {
    alert("please insert the correct amount");
    return;
  }

  if (expense.innerText <= Number(totalBudget.value)) {
    budget.innerHTML = totalBudget.value;
    balance.innerText = Number(budget.innerText) - Number(expense.innerText);
  } else {
    alert("please insert amount that is greater than the current Expenses");
  }
  totalBudget.value = "";
}

function addExpense() {
  if (
    Number(budget.innerText) === 0 ||
    !/^\d+(\.\d+)?$/.test(budget.innerHTML)
  ) {
    alert("please set budget first");
    return;
  }
  if (title.value.trim() === "") {
    alert("please write the title of the product");
    return;
  }
  if (!/^\d+(\.\d+)?$/.test(cost.value)) {
    alert("please enter the correct cost");
    return;
  }
  if (category.value === category[0].value) {
    alert("please select category");
    return;
  }
  if (date.value.trim() === "") {
    alert("Enter the Date");
    return;
  }
  if (Number(cost.value) > Number(balance.innerText)) {
    alert("Expense is exceeding Total Budget.");
    return;
  }

  let tbody = document.getElementById("tbody");
  let tr = document.createElement("tr");
  tr.classList.add("tableRow");
  let actionButtons = document.createElement("td");
  actionButtons.classList.add("tableData");
  let edit = document.createElement("button");
  edit.classList.add("tableBtn");
  let dlt = document.createElement("button");
  dlt.classList.add("tableBtn");

  ["title", "cost", "category"].forEach(function (id) {
    let td = document.createElement("td");
    td.classList.add("tableData");
    td.innerHTML = document.getElementById(id).value;
    tr.appendChild(td);
  });

  let dateTd = document.createElement("td");
  dateTd.classList.add("tableData");
  dateTd.innerHTML = date.value.split("-").reverse().join("-");
  tr.appendChild(dateTd);

  edit.innerHTML = "Edit";
  dlt.innerHTML = "Delete";
  actionButtons.appendChild(edit);
  actionButtons.appendChild(dlt);
  tr.appendChild(actionButtons);
  tbody.appendChild(tr);

  expense.innerHTML = Number(expense.innerHTML) + Number(cost.value);
  balance.innerText = Number(budget.innerText) - Number(expense.innerText);

  resetForm();

  dlt.onclick = function () {
    let deletedCost = Number(this.parentNode.parentNode.cells[1].innerText);
    this.parentNode.parentNode.remove();
    expense.innerText = Number(expense.innerText) - deletedCost;
    balance.innerText = Number(balance.innerText) + deletedCost;
    resetForm();
  };

  edit.onclick = function () {
    let editable = this.parentNode.parentNode;
    let editCost = Number(editable.cells[1].innerText);

    title.value = editable.cells[0].innerHTML;
    cost.value = editable.cells[1].innerHTML;
    category.value = editable.cells[2].innerText;
    date.value = editable.cells[3].innerHTML.split("-").reverse().join("-");

    expensebtn.innerHTML = "Save";
    expensebtn.after(cancelbtn);

    let tempExpense = Number(expense.innerText) - editCost;
    let tempBalance = Number(balance.innerText) + editCost;

    cancelbtn.onclick = resetForm;

    expensebtn.onclick = function () {
      if (Number(cost.value) > tempBalance) {
        alert(
          "Expense is exceeding Total Budget. Either increase Total Budget or insert less Product price",
        );
        return;
      }

      expense.innerText = tempExpense + Number(cost.value);
      balance.innerText = tempBalance - Number(cost.value);

      editable.cells[0].innerHTML = title.value;
      editable.cells[1].innerHTML = cost.value;
      editable.cells[2].innerText = category.value;
      editable.cells[3].innerHTML = date.value.split("-").reverse().join("-");

      resetForm();
    };
  };
}

expensebtn.onclick = addExpense;

function filter() {
  let selected = document.getElementById("filterOption").value;

  Array.from(document.getElementById("tbody").rows).forEach(function (row) {
    row.style.display =
      selected === "All" || selected === row.cells[2].innerText ? "" : "none";
  });
}
