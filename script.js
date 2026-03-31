import {
  expenseData,
  expenseSummaryData,
  user,
  expenseCategories,
} from "./data.js";

// Function definitions
function renderExpenseOverview() {
  document.getElementById("expenses").textContent =
    "$" + expenseData.totalExpenses;
  document.getElementById("monthlyIncome").textContent = "$" + user.income;
  document.getElementById("balance").textContent =
    "$" + (user.income - expenseData.totalExpenses);
}

function renderExpenseSummary() {
  let table = document.getElementById("expense-summary");
  let tbody = table.querySelector("tbody");

  tbody.innerHTML = "";

  console.log(expenseSummaryData.length);

  expenseSummaryData.forEach((expenseCat) => {
    let row = document.createElement("tr");
    let cell1 = document.createElement("td");
    cell1.textContent = expenseCat.categoryName;
    row.appendChild(cell1);

    let cell2 = document.createElement("td");
    cell2.textContent = expenseCat.percentage;
    row.appendChild(cell2);

    tbody.appendChild(row);
  });
}

function renderExpenseData() {
  let tbody = document.querySelector("#expense-details tbody");
  tbody.innerHTML = "";

  console.log(expenseData.expenses.length);

  expenseData.expenses.forEach((expense) => {
    let row = document.createElement("tr");
    let cell1 = document.createElement("td");
    let cell2 = document.createElement("td");
    let cell3 = document.createElement("td");
    let cell4 = document.createElement("td");

    cell1.textContent = updateDateFormat(expense.date);
    cell2.textContent = expense.description;
    cell3.textContent = "$" + expense.amount;
    cell4.innerHTML = `<div class="pe-2 d-flex justify-content-end"><a href="#" class="me-2 edit expButton" data-mode="edit" data-expense='${JSON.stringify(expense)}'> <img src="images/edit.png" class="detailsIcon" alt="Edit Expense Item" /></a> 
      <a href="#" class="delete" data-bs-toggle="modal" data-bs-target="#deleteModal"> <img src="images/delete.png" class="detailsIcon" alt="Delete Expense Item" /> </a> </div>`;

    row.append(cell1, cell2, cell3, cell4);

    tbody.appendChild(row);
  });
}

function updateDateFormat(date) {
  const d = new Date(date);
  const month = d.toLocaleString("en-US", { month: "short" });
  const day = d.getDate();
  const dayOfWeek = d.toLocaleString("en-US", { weekday: "short" });

  return `${month} ${day}, ${dayOfWeek}`;
}

function setCategoryDropdown() {
  const categoryDropdown = document.getElementById("category");

  console.log(expenseCategories.categories.length);

  expenseCategories.categories.forEach((category) => {
    const op = document.createElement("option");
    op.textContent = category;
    op.value = category;
    categoryDropdown.appendChild(op);
  });
}

function addExpenseHandler() {
  $(".expButton").click(function (event) {
    const modalElement = document.getElementById("expenseModal");
    event.preventDefault(); // to stop page scrolling on showing modal window
    const mode = $(this).data("mode");
    if (mode === "edit") {
      const expense = $(this).data("expense");

      const d = new Date(expense.date);
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());

      $(".modal-title").text("Edit Expense");
      $("#date").val(d.toISOString().split("T")[0]);
      $("#category").val(expense.categoryName);
      $("#description").val(expense.description);
      $("#amount").val(expense.amount);
      $("#expense-submit-btn").text("Save Changes");
      bootstrap.Modal.getOrCreateInstance(modalElement).show();
    } else {
      $("#modalTitle").text("Add Expense");
      $("#expense-submit-btn").text("Submit");
      $("#expenseForm")[0].reset(); // Clear form fields if adding a new expense
      bootstrap.Modal.getOrCreateInstance(modalElement).show();
    }
  });
}

// Function calls
$(renderExpenseOverview);
$(renderExpenseSummary);
$(renderExpenseData);
$(setCategoryDropdown);
$(addExpenseHandler);
