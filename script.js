
// GET HTML ELEMENTS

const form = document.getElementById("transactionForm");

const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");

const incomeDisplay = document.getElementById("income");
const expenseDisplay = document.getElementById("expense");
const balanceDisplay = document.getElementById("balance");

const transactionList = document.getElementById("transactionList");
const errorMessage = document.getElementById("errorMessage");

const filterType = document.getElementById("filterType");
const themeToggle = document.getElementById("themeToggle");
const submitBtn = document.getElementById("submitBtn");
const exportBtn = document.getElementById("exportBtn");


// GET TODAY'S DATE

const today = new Date().toISOString().split("T")[0];

date.value = today;
date.max = today;


// LOAD DATA FROM LOCAL STORAGE

let transactions = [];

try {
    transactions = JSON.parse(
        localStorage.getItem("transactions")
    ) || [];
} catch (error) {
    transactions = [];
}

let editId = null;


// SAVE DATA IN LOCAL STORAGE

function saveData() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}


// ADD OR UPDATE TRANSACTION

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const desc = description.value.trim();
    const amt = Number(amount.value);
    const transactionType = type.value;
    const cat = category.value;
    const transactionDate = date.value;

    // VALIDATION

    if (!desc || !transactionType || !cat || !transactionDate) {

        errorMessage.textContent = "Please fill all fields!";
        return;

    }

    if (!Number.isFinite(amt) || amt <= 0) {

        errorMessage.textContent =
            "Amount must be greater than zero!";

        return;

    }

    if (transactionDate > today) {

        errorMessage.textContent =
            "Future dates are not allowed!";

        return;

    }

    errorMessage.textContent = "";


    // EDIT EXISTING TRANSACTION

    if (editId !== null) {

        const index = transactions.findIndex(
            transaction => transaction.id === editId
        );

        if (index !== -1) {

            transactions[index] = {

                id: editId,
                description: desc,
                amount: amt,
                type: transactionType,
                category: cat,
                date: transactionDate

            };

        }

        editId = null;

        submitBtn.textContent = "Add Transaction";

    }

    // ADD NEW TRANSACTION

    else {

        const newTransaction = {

            id: Date.now(),
            description: desc,
            amount: amt,
            type: transactionType,
            category: cat,
            date: transactionDate

        };

        transactions.push(newTransaction);

    }


    saveData();

    updateDashboard();

    form.reset();

    date.value = today;

});


// CALCULATE INCOME, EXPENSE AND BALANCE

function updateDashboard() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {

            totalIncome += transaction.amount;

        }

        else {

            totalExpense += transaction.amount;

        }

    });

    const balance = totalIncome - totalExpense;

    incomeDisplay.textContent = totalIncome.toFixed(2);

    expenseDisplay.textContent = totalExpense.toFixed(2);

    balanceDisplay.textContent = balance.toFixed(2);

    displayTransactions();

}


// DISPLAY TRANSACTIONS

function displayTransactions() {

    transactionList.innerHTML = "";

    let filteredTransactions = transactions;

    // APPLY FILTER

    if (filterType.value !== "all") {

        filteredTransactions = transactions.filter(
            transaction => transaction.type === filterType.value
        );

    }

    // EMPTY STATE

    if (filteredTransactions.length === 0) {

        const message = document.createElement("p");

        message.id = "emptyMessage";

        message.textContent = transactions.length === 0
            ? "No transactions yet. Add your first transaction!"
            : "No transactions found for this filter.";

        transactionList.appendChild(message);

        return;

    }


    // DISPLAY EACH TRANSACTION

    filteredTransactions.forEach(function(transaction) {

        const item = document.createElement("div");

        item.className =
            `transaction-item ${transaction.type}`;


        // TRANSACTION DETAILS

        const details = document.createElement("div");

        details.className = "transaction-details";

        const heading = document.createElement("h3");

        heading.textContent = transaction.description;

        const info = document.createElement("p");

        info.textContent =
            transaction.category + " | " + transaction.date;

        details.appendChild(heading);

        details.appendChild(info);


        // TRANSACTION AMOUNT

        const price = document.createElement("span");

        price.className =
            `transaction-amount ${transaction.type}-text`;

        const sign =
            transaction.type === "income" ? "+" : "-";

        price.textContent =
            sign + "₹" + transaction.amount.toFixed(2);


        // ACTION BUTTONS

        const actions = document.createElement("div");

        actions.className = "actions";


        // EDIT BUTTON

        const editButton = document.createElement("button");

        editButton.className = "edit-btn";

        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {

            editTransaction(transaction.id);

        });


        // DELETE BUTTON

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {

            deleteTransaction(transaction.id);

        });


        actions.appendChild(editButton);

        actions.appendChild(deleteButton);


        // ADD ELEMENTS TO TRANSACTION ITEM

        item.appendChild(details);

        item.appendChild(price);

        item.appendChild(actions);

        transactionList.appendChild(item);

    });

}


// DELETE TRANSACTION

function deleteTransaction(id) {

    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    if (editId === id) {

        editId = null;

        form.reset();

        date.value = today;

        submitBtn.textContent = "Add Transaction";

    }

    saveData();

    updateDashboard();

}


// EDIT TRANSACTION

function editTransaction(id) {

    const transaction = transactions.find(
        transaction => transaction.id === id
    );

    if (!transaction) return;

    description.value = transaction.description;

    amount.value = transaction.amount;

    type.value = transaction.type;

    category.value = transaction.category;

    date.value = transaction.date;

    editId = id;

    submitBtn.textContent = "Update Transaction";

    errorMessage.textContent = "";

    form.scrollIntoView({
        behavior: "smooth"
    });

}


// FILTER TRANSACTIONS

filterType.addEventListener("change", function() {

    displayTransactions();

});


// DARK AND LIGHT MODE

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    const isDark =
        document.body.classList.contains("dark");

    themeToggle.textContent =
        isDark ? "Light Mode" : "Dark Mode";

    localStorage.setItem("darkMode", isDark);

});


// RESTORE PREVIOUS THEME

if (localStorage.getItem("darkMode") === "true") {

    document.body.classList.add("dark");

    themeToggle.textContent = "Light Mode";

}


// EXPORT TRANSACTIONS AS CSV

exportBtn.addEventListener("click", function() {

    if (transactions.length === 0) {

        alert("No transactions to export!");

        return;

    }

    let csv =
        "Description,Amount,Type,Category,Date\n";

    transactions.forEach(function(t) {

        const safeDescription =
            '"' + t.description.replace(/"/g, '""') + '"';

        const safeCategory =
            '"' + t.category.replace(/"/g, '""') + '"';

        csv +=
            `${safeDescription},${t.amount},${t.type},${safeCategory},${t.date}\n`;

    });


    // CREATE CSV FILE

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "transactions.csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);

});


// INITIAL DASHBOARD DISPLAY

updateDashboard();
