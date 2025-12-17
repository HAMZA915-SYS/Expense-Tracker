const form = document.getElementById("expenseForm");
const list = document.getElementById("list");
const balanceEl = document.getElementById("balance");
const emptyMsg = document.getElementById("empty");
const filterBtns = document.querySelectorAll(".filters button");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let currentFilter = "all";

/* Save to storage */
function save() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

/* Calculate balance */
function calculateBalance() {
  let balance = 0;
  transactions.forEach(t => {
    balance += t.type === "income" ? t.amount : -t.amount;
  });

  balanceEl.textContent = balance.toLocaleString();
  balanceEl.classList.remove("bump");
  void balanceEl.offsetWidth; // restart animation
  balanceEl.classList.add("bump");
}

/* Render list */
function render() {
  list.innerHTML = "";

  const filtered = currentFilter === "all"
    ? transactions
    : transactions.filter(t => t.type === currentFilter);

  emptyMsg.style.display = filtered.length ? "none" : "block";

  filtered.forEach((t, index) => {
    const li = document.createElement("li");
    li.className = `transaction ${t.type}`;
    li.innerHTML = `
      <div>
        <strong>${t.description}</strong>
        <span>${t.amount}</span>
      </div>
      <button class="delete">✖</button>
    `;
li.querySelector(".delete").addEventListener("click", () => {
  li.classList.add("removing");
  setTimeout(() => {
    transactions.splice(index, 1);
    save();
    calculateBalance();
    render();
  }, 250);
});


    list.appendChild(li);
  });
}

/* Add transaction */
form.addEventListener("submit", e => {
  e.preventDefault();

  const amount = +document.getElementById("amount").value;
  const description = document.getElementById("description").value.trim();
  const type = document.getElementById("type").value;

  if (!amount || !description) return;

  transactions.push({ amount, description, type });
  save();
  calculateBalance();
  render();
  form.reset();
});
filterBtns[0].classList.add("active");


/* Filters */
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    render();
  });
});


/* Init */
calculateBalance();
render();