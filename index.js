const { getAllExpenses, addExpense, getTotalAmount } = require('./expenses');

console.log("=== QUẢN LÝ CHI TIÊU CÁ NHÂN ===");
addExpense("Mua sách lập trình", 120000, "Học tập");

const list = getAllExpenses();
for (let i = 0; i < list.length; i++) {
<<<<<<< HEAD
    console.log(`${list[i].id}. ${list[i].title} (${list[i].category}): ${list[i].amount} VND`);
}
console.log(`Tổng chi tiêu: ${getTotalAmount()} VND`);
=======
    console.log(`${list[i].id}. ${list[i].title} (${list[i].category}): ${list[i].amount} đồng`);
}
console.log(`Tổng chi tiêu: ${getTotalAmount()} đồng`);
>>>>>>> feature/currency-dong
