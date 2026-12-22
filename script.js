const form = document.getElementById("expenseForm");
const list = document.getElementById("expenseList");
const empty = document.getElementById("empty");
const dateInput = document.getElementById("date");
let expenses = JSON.parse(localStorage.getItem("studentExpenses") || "[]");

dateInput.value = new Date().toISOString().slice(0, 10);

function money(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(value);
}
function save() {
  localStorage.setItem("studentExpenses", JSON.stringify(expenses));
  render();
}
function render() {
  list.innerHTML = "";
  let total = 0;
  let monthTotal = 0;
  const currentMonth = new Date().toISOString().slice(0, 7);
  expenses.sort((a, b) => b.date.localeCompare(a.date));
  expenses.forEach((expense) => {
    total += expense.amount;
    if (expense.date.slice(0, 7) === currentMonth) monthTotal += expense.amount;
    const row = document.createElement("tr");
    [expense.description, expense.category, expense.date, money(expense.amount)].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });
    const action = document.createElement("td");
    const remove = document.createElement("button");
    remove.className = "delete";
    remove.type = "button";
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", `Delete ${expense.description}`);
    remove.addEventListener("click", () => {
      expenses = expenses.filter(item => item.id !== expense.id);
      save();
    });
    action.appendChild(remove);
    row.appendChild(action);
    list.appendChild(row);
  });
  document.getElementById("total").textContent = money(total);
  document.getElementById("monthTotal").textContent = money(monthTotal);
  document.getElementById("count").textContent = expenses.length;
  empty.hidden = expenses.length > 0;
  document.querySelector(".table-wrap").hidden = expenses.length === 0;
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const description = document.getElementById("description").value.trim();
  const amount = Number(document.getElementById("amount").value);
  const date = dateInput.value;
  if (!description || !Number.isFinite(amount) || amount <= 0 || !date) return;
  expenses.push({
    id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())),
    description,
    amount,
    category: document.getElementById("category").value,
    date
  });
  form.reset();
  dateInput.value = new Date().toISOString().slice(0, 10);
  save();
});
document.getElementById("clearAll").addEventListener("click", () => {
  if (expenses.length && confirm("Delete all saved expenses?")) {
    expenses = [];
    save();
  }
});
render();
