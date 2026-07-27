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

function setBudget() {
  if (!/^\d+(\.\d+)?$/.test(totalBudget.value)) {
    alert("please insert the correct amount");
    return;
  }

  //main logic

  if (expense.innerText <= Number(totalBudget.value)) {
    budget.innerHTML = totalBudget.value;
    balance.innerText = budget.innerText - expense.innerText;
  } else {
    alert("please insert amount that is greater than the current Expenses");
  }

  // main logic end

  totalBudget.value = "";
}

expensebtn.onclick = function addExpense() {
  let tbody = document.getElementById("tbody");

  let tr = document.createElement("tr");

  let titleValue = document.createElement("td");
  let costValue = document.createElement("td");
  let categoryValue = document.createElement("td");
  let dateValue = document.createElement("td");
  let actionButtons = document.createElement("td");

  if (
    budget.innerHTML.trim() === "" ||
    !/^\d+(\.\d+)?$/.test(budget.innerHTML)
  ) {
    alert("please set budget first");
    return;
  } else if (title.value.trim() === "") {
    alert("please write the title of the product");
    return;
  } else if (!/^\d+(\.\d+)?$/.test(cost.value)) {
    alert("please enter the correct cost");
    return;
  } else if (category.value === category[0].value) {
    alert("please select category");
    return;
  } else if (date.value.trim() === "") {
    alert("Enter the Date");
    return;
  } else if (Number(cost.value) > Number(balance.innerText)) {
    alert(
      "Expense is exceeding Total Budget. Either increase Total Budget or insert less Product price",
    );
    return;
  }

  titleValue.innerHTML = title.value;
  costValue.innerHTML = cost.value;
  categoryValue.innerHTML = category.value;
  dateValue.innerHTML = date.value.split("-").reverse().join("-");

  let edit = document.createElement("button");
  let dlt = document.createElement("button");

  edit.innerHTML = "edit";
  dlt.innerHTML = "Delete";

  tr.appendChild(titleValue);
  tr.appendChild(costValue);
  tr.appendChild(categoryValue);
  tr.appendChild(dateValue);

  actionButtons.appendChild(edit);
  actionButtons.appendChild(dlt);

  tr.appendChild(actionButtons);
  tbody.appendChild(tr);

  expense.innerHTML = Number(expense.innerHTML) + Number(cost.value);
  balance.innerText = Number(budget.innerText) - Number(expense.innerText);

  title.value = "";
  cost.value = "";
  category.value = category[0].value;
  date.value = "";

  dlt.onclick = function () {
    this.parentNode.parentNode.remove();
    expense.innerText =
      Number(expense.innerText) -
      Number(this.parentNode.parentNode.cells[1].innerText);
    balance.innerText =
      Number(balance.innerText) +
      Number(this.parentNode.parentNode.cells[1].innerText);
expensebtn.innerHTML = "Add Expense";
      title.value = "";
      cost.value = "";
  category.value = category[0].value;
      date.value = "";
      cancelbtn.remove();
      expensebtn.onclick = addExpense;


  };

  edit.onclick = function () {
    let editable = this.parentNode.parentNode;

    
    expensebtn.after(cancelbtn);

    cancelbtn.onclick = function () {
      expensebtn.innerHTML = "Add Expense";
      title.value = "";
      cost.value = "";
  category.value = category[0].value;
      date.value = "";
      cancelbtn.remove();
      expensebtn.onclick = addExpense;
    };

    title.value = editable.cells[0].innerHTML;
    cost.value = editable.cells[1].innerHTML;
    category.value = editable.cells[2].innerText;
    date.value = editable.cells[3].innerHTML.split("-").reverse().join("-");

    expensebtn.innerHTML = "Save";

    let editCost = Number(this.parentNode.parentNode.cells[1].innerText);

    tempExpense = Number(expense.innerText) - editCost;
    tempBalance = Number(balance.innerText) + editCost;

    expensebtn.onclick = function () {
      if (Number(cost.value) > Number(tempBalance)) {
        alert(
          "Expense is exceeding Total Budget. Either increase Total Budget or insert less Product price",
        );
        return;
      }

      tempExpense += Number(cost.value);
      tempBalance -= Number(cost.value);

      expense.innerText = tempExpense;
      balance.innerText = tempBalance;

      editable.cells[0].innerHTML = title.value;
      editable.cells[1].innerHTML = cost.value;
      editable.cells[2].innerText = category.value;
      editable.cells[3].innerHTML = date.value.split("-").reverse().join("-");

      expensebtn.innerHTML = "Add Expense";
      title.value = "";
      cost.value = "";
  category.value = category[0].value;
      date.value = "";
      expensebtn.onclick = addExpense;
      cancelbtn.remove();
    };
  };
};

function filter() {
  let selected = document.getElementById("filterOption").value;
  let rows = Array.from(document.getElementById("tbody").rows);

  rows.forEach(function (row) {
    if (selected === "All" || selected === row.cells[2].innerText) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
}
