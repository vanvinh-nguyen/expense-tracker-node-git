const { getAllExpenses, getTotalAmount } = require('./expenses');

console.log("=== QUẢN LÝ CHI TIÊU CÁ NHÂN ===");
const list = getAllExpenses();
for (let i = 0; i < list.length; i++) {
    console.log(`${list[i].id}. ${list[i].title} (${list[i].category}): ${list[i].amount} VNĐ`);
}
console.log(`Tổng chi tiêu: ${getTotalAmount()} VNĐ`);