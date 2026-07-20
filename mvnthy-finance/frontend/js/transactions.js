transactionForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const newTx = {
        id: Date.now(),
        title: document.getElementById('title').value,
        amount: parseFloat(document.getElementById('amount').value),
        type: document.getElementById('type').value,
        category: document.getElementById('category').value,
        date: new Date().toISOString().split('T')[0]
    };

    if (isGuestMode) {
        guestTransactions.push(newTx);
        localStorage.setItem('guest_tx', JSON.stringify(guestTransactions));
        transactionForm.reset();
        renderData();
        switchPage('dashboard');
    } else {
        try {
            newTx.email = currentUserEmail;
            const res = await fetch(`${API_BASE_URL}/api/transactions`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newTx)
            });
            if (res.ok) {
                transactionForm.reset();
                renderData();
                switchPage('dashboard');
            }
        } catch (err) { alert('Save to server failed!'); }
    }
});

async function deleteTransaction(id) {
    if (confirm("Delete this record?")) {
        if (isGuestMode) {
            guestTransactions = guestTransactions.filter(item => item.id !== id);
            localStorage.setItem('guest_tx', JSON.stringify(guestTransactions));
            renderData();
        } else {
            try {
                const res = await fetch(`${API_BASE_URL}/api/transactions/${id}?email=${currentUserEmail}`, {
                    method: 'DELETE'
                });
                if (res.ok) renderData();
            } catch (err) { alert("Delete from server failed!"); }
        }
    }
}
