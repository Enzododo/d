function updateDashboard(data) {
    let income = 0, expense = 0;
    data.forEach(item => {
        if (item.type === 'income') income += Number(item.amount);
        else expense += Number(item.amount);
    });
    totalBalanceEl.innerText = `$${(income - expense).toFixed(2)}`;
    totalIncomeEl.innerText = `$${income.toFixed(2)}`;
    totalExpenseEl.innerText = `$${expense.toFixed(2)}`;
}

async function renderData() {
    if (isGuestMode) {
        const localData = JSON.parse(localStorage.getItem('guest_tx')) || [];
        updateDashboard(localData);
        displayTable(localData);
    } else {
        try {
            const res = await fetch(`${API_BASE_URL}/api/transactions?email=${currentUserEmail}`);
            if (res.ok) {
                const data = await res.json();
                updateDashboard(data);
                displayTable(data);
            } else {
                throw new Error("Server Error");
            }
        } catch (err) {
            tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--accent-red);">Server Connection Failed!</td></tr>';
        }
    }
}

function displayTable(data) {
    tableBody.innerHTML = '';
    if (data.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No records found.</td></tr>';
        return;
    }
    data.forEach(item => {
        const tr = document.createElement('tr');
        const isIncome = item.type === 'income';
        const transactionId = item._id ? `"${item._id}"` : item.id;

        tr.innerHTML = `
            <td><strong>${item.title}</strong></td>
            <td><span style="color: var(--text-sub); font-size:14px;">${item.category}</span></td>
            <td><span class="${isIncome ? 'text-income' : 'text-expense'}">${item.type.toUpperCase()}</span></td>
            <td class="${isIncome ? 'text-income' : 'text-expense'}">${isIncome ? '+' : '-'}$${Number(item.amount).toFixed(2)}</td>
            <td>
                <button class="btn-delete" onclick='deleteTransaction(${transactionId})'>
                    <i class="fa-solid fa-trash"></i> Delete
                </button>
            </td>
        `;
        tableBody.appendChild(tr);
    });
}
