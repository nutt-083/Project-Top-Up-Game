async function testCreateUser() {
    try {
        // 1. Login
        console.log("Logging in...");
        const loginRes = await fetch("http://localhost:8888/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ identity: "admin_test", password: "password123" })
        });
        if (!loginRes.ok) throw new Error(`Login failed: ${loginRes.statusText}`);
        const loginData = await loginRes.json();
        const token = loginData.token;
        console.log("Login successful, token obtained.");

        // 2. Create User
        console.log("Creating user...");
        const newUser = {
            username: "api_test_user_fetch",
            password: "password123",
            email: "api_test_fetch@example.com",
            phone: "0112224444",
            role: "USER"
        };
        const createRes = await fetch("http://localhost:8888/api/admin/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(newUser)
        });

        if (!createRes.ok) {
            const err = await createRes.text();
            throw new Error(`Create user failed: ${err}`);
        }
        const createData = await createRes.json();
        console.log("User created:", createData);

        // 3. Verify User in List
        console.log("Fetching users...");
        const usersRes = await fetch("http://localhost:8888/api/admin/users", {
            headers: { "Authorization": `Bearer ${token}` }
        });
        const usersData = await usersRes.json();
        const found = usersData.find(u => u.username === "api_test_user_fetch");
        if (found) {
            console.log("User found in list:", found);
        } else {
            console.error("User NOT found in list!");
        }

    } catch (err) {
        console.error("Error:", err.message);
    }
}

testCreateUser();
