"use strict";

const input = document.getElementById("userId");
const button = document.getElementById("btn");
const statusText = document.getElementById("status");
const resultBox = document.getElementById("result");

button.addEventListener("click", async () => {
  const id = input.value;

  if (!id) {
    statusText.textContent = "Enter a user ID";
    statusText.className = "mt-3 text-yellow-600";
    return;
  }

  statusText.textContent = "Loading...";
  statusText.className = "mt-3 text-yellow-500";
  resultBox.textContent = "";

  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

    if (!res.ok) {
      throw new Error();
    }

    const data = await res.json();

    statusText.textContent = "Success!";
    statusText.className = "mt-3 text-green-600";

    resultBox.textContent = `
Name: ${data.name}
Email: ${data.email}
City: ${data.address.city}
`;
  } catch {
    statusText.textContent = "Error";
    statusText.className = "mt-3 text-red-600";
  }
});