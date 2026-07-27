async function go() {
  try {
    const login = await fetch('http://localhost:8081/api/v1/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: "rakesh.mehta@example.com", password: "password" })
    });
    const loginData = await login.json();
    const token = loginData.jwt;
    console.log("Token:", token ? "Got it" : "Failed");

    if (!token) {
        console.log("Login output:", loginData);
        return;
    }

    const stats = await fetch('http://localhost:8081/api/v1/doctors/stats/advanced', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    console.log("Stats status:", stats.status);
    const text = await stats.text();
    console.log(text);
  } catch (e) {
    console.error(e);
  }
}
go();
