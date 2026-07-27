async function go() {
  const login = await fetch('http://localhost:8081/api/v1/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: "admin", password: "wrongpassword" })
  });
  console.log("Status:", login.status);
  const text = await login.text();
  console.log("Body:", text);
}
go();
