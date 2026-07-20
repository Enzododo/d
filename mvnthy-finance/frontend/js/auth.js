// មុខងារសម្រាប់ការ Login
document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message || "Login failed!");
            return;
        }

        isGuestMode = false;
        currentUserEmail = result.user.email;

        userBadge.innerText = `👤 ${result.user.name}`;
        userBadge.style.backgroundColor = "#10b98133";
        userBadge.style.color = "#10b981";

        const localGuestData = JSON.parse(localStorage.getItem('guest_tx')) || [];
        if (localGuestData.length > 0) {
            try {
                await fetch(`${API_BASE_URL}/api/transactions/sync`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: currentUserEmail, transactions: localGuestData })
                });
                localStorage.removeItem('guest_tx');
                guestTransactions = [];
            } catch (syncError) { console.error("Sync failed:", syncError); }
        }

        document.getElementById('page-login').classList.remove('active');
        document.getElementById('login-form').reset();
        enterApp();

    } catch (error) {
        alert("Cannot connect to server. Make sure your backend is running!");
    }
});

// មុខងារសម្រាប់ការ Register (កែប្រែថ្មី៖ ចូលទៅក្នុង App ភ្លាមៗតែម្ដង - Modified: Instant login)
document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;

    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });

        const result = await response.json();

        if (response.ok || response.status === 201) {
            alert("🎉 Account created and logged in successfully!");

            // 1. ប្តូរទៅជា Mode គណនីចុះឈ្មោះ (Disable guest mode)
            isGuestMode = false;
            currentUserEmail = result.user.email;

            // 2. បង្ហាញឈ្មោះនៅលើ Sidebar Badge
            userBadge.innerText = `👤 ${result.user.name}`;
            userBadge.style.backgroundColor = "#10b98133";
            userBadge.style.color = "#10b981";

            // 3. ពិនិត្យមើលថាតើមានទិន្នន័យ Guest ត្រូវ Sync ដែរឬទេ
            const localGuestData = JSON.parse(localStorage.getItem('guest_tx')) || [];
            if (localGuestData.length > 0) {
                try {
                    await fetch(`${API_BASE_URL}/api/transactions/sync`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ email: currentUserEmail, transactions: localGuestData })
                    });
                    localStorage.removeItem('guest_tx');
                    guestTransactions = [];
                } catch (syncError) { console.error("Sync failed during auto-login:", syncError); }
            }

            // 4. សម្អាត Form និងបើកចូលផ្ទាំង Dashboard ភ្លាមៗ
            document.getElementById('page-register').classList.remove('active');
            document.getElementById('register-form').reset();
            enterApp();

        } else {
            alert("⚠️ Registration failed: " + (result.message || "Email might already exist"));
        }
    } catch (error) {
        alert("Cannot connect to server. Make sure your backend is running!");
    }
});
