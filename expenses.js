const expenses = [
    { id: 1, title: "Cà phê sáng", amount: 25000, category: "Ăn uống" },
    { id: 2, title: "Đổ xăng", amount: 60000, category: "Di chuyển" }
];

function getAllExpenses() {
    return expenses;
}

function addExpense(title, amount, category) {
    const newItem = {
        id: expenses.length + 1,
        title: title,
        amount: amount,
        category: category
    };
    expenses.push(newItem);
}

function filterByCategory(category) {
    const result = [];
    for (let i = 0; i < expenses.length; i++) {
        if (expenses[i].category === category) {
            result.push(expenses[i]);
        }
    }
    return result;
}

function getTotalAmount() {
    let total = 0;
    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
    }
    return total;
}

module.exports = { getAllExpenses, addExpense, filterByCategory, getTotalAmount };
