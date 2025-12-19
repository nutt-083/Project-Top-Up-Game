import axios from "axios";

async function testCreateUser() {
    try {
        // 1. Login
        console.log("Logging in...");
        const loginRes = await axios.post("http://localhost:8888/api/auth/login", {
            identity: "admin_test",
            password: "password123"
        });
        const token = loginRes.data.token;
        console.log("Login successful, token obtained.");

        // 2. Create User
        console.log("Creating user...");
        const newUser = {
            username: "api_test_user",
            password: "password123",
            email: "api_test@example.com",
            phone: "0112223333",
            role: "USER"
        };
        const createRes = await axios.post("http://localhost:8888/api/admin/users", newUser, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log("User created:", createRes.data);

        // 3. Verify User in List
        console.log("Fetching users...");
        const usersRes = await axios.get("http://localhost:8888/api/admin/users", {
            headers: { Authorization: `Bearer ${token}` }
        });
        const found = usersRes.data.find(u => u.username === "api_test_user");
        if (found) {
            console.log("User found in list:", found);
        } else {
            console.error("User NOT found in list!");
        }

    } catch (err) {
        console.error("Error:", err.response ? err.response.data : err.message);
    }
}

testCreateUser();
