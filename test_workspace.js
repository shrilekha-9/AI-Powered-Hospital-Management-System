async function go() {
  try {
    const login = await fetch('http://localhost:8081/api/v1/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: "rakesh.mehta@example.com", password: "password" })
    });
    const loginData = await login.json();
    const token = loginData.jwt;

    const res = await fetch('http://localhost:8081/api/v1/doctors/workspace/1', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    console.log("Workspace status:", res.status);
    const text = await res.text();
    console.log(text);
  } catch (e) {
    console.error(e);
  }
}
go();
