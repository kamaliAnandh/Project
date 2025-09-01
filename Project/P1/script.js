document.getElementById("employeeForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const position = document.getElementById("position").value.trim();
    const salary = document.getElementById("salary").value.trim();

    if (!name || !position || !salary) {
        alert("Please fill in all fields.");
        return;
    }

    addEmployee(name, position, salary);

    // Clear form
    document.getElementById("employeeForm").reset();
});

function addEmployee(name, position, salary) {
    const table = document.getElementById("employeeTable").getElementsByTagName("tbody")[0];
    const row = table.insertRow();

    row.innerHTML = `
        <td>${name}</td>
        <td>${position}</td>
        <td>$${salary}</td>
        <td><button class="delete-btn" onclick="deleteEmployee(this)">Delete</button></td>
    `;
}

function deleteEmployee(button) {
    const row = button.parentElement.parentElement;
    row.remove();
}
