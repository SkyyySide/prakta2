const expenseTracker = {
  expenses: [],
  nextId: 1,
  addExpense(title, amount, category) {
    if (!title || typeof amount !== 'number' || amount <= 0 || !category) {
      console.error("not corect");
      return;
    }
  const newExpense = {
       id: this.nextId++,
      title,
      amount,
      category
    };

    this.expenses.push(newExpense);
    console.log(`added ${title}`);
  },
  printAllExpenses() {
    console.log("aLL");
    if (this.expenses.length === 0) {
      console.log("empty");
      return;
    }
    this.expenses.forEach(exp => {
      console.log(`[ID: ${exp.id}] ${exp.title} | ${exp.amount}p. | category: ${exp.category}`);
    });
  },

  getTotalAmount() {
    const total = this.expenses.reduce((sum, exp) => sum + exp.amount, 0);
    console.log("check");
    console.log(`total: ${total}p `);

    return total;
  },

  getExpensesByCategory(category) {
    const filtered = this.expenses.filter(exp => exp.category.toLowerCase() === category.toLowerCase());
    const catTotal = filtered.reduce((sum, exp) => sum + exp.amount, 0);
    
    console.log(`filtered category "${category}":`);
    console.log(`tatol: ${catTotal} р`);
    return filtered;
  },

  findExpenseByTitle(searchString) {
    const found = this.expenses.find(exp => 
      exp.title.toLowerCase().includes(searchString.toLowerCase())
    );

    if (found) {
      console.log(`found: ${found.title} (${found.amount} р)`);
      found.title += " addingline"; 
    } else {
      console.log(`\n "${searchString}" not found`);
    }
    return found;
  },
  deleteExpenseById(id) {
    const index = this.expenses.findIndex(exp => exp.id === id);
    if (index !== -1) {
      const removed = this.expenses.splice(index, 1);
      console.log(`\n"${removed[0].title}" deleted`);
    } else {
      console.log(`\nerr ID ${id}not found`);
    }
  },

  printCategoryStats() {
    const stats = {};
    this.expenses.forEach(exp => {
      stats[exp.category] = (stats[exp.category] || 0) + exp.amount;
    });

    console.log("stats");
    for (let cat in stats) {
      console.log(`${cat}: ${stats[cat]} р`);
    }
  }
};


expenseTracker.addExpense("Кофе", 250, "Еда");
expenseTracker.addExpense("Подписка Netflix", 800, "Развлечения");
expenseTracker.addExpense("Бургер", 450, "Еда");
expenseTracker.addExpense("Такси", 600, "Транспорт");

expenseTracker.printAllExpenses();
expenseTracker.getTotalAmount();
expenseTracker.getExpensesByCategory("Еда");
expenseTracker.findExpenseByTitle("Кофе");
expenseTracker.printCategoryStats();

expenseTracker.deleteExpenseById(2);
expenseTracker.printAllExpenses();