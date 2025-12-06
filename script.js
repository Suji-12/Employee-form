
let employees = [];
let id = 1;

const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");
const addBtn = document.getElementById("addUser");
const message = document.getElementById("message");
const employeesDiv = document.getElementById("employees");

addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const profession = professionInput.value.trim();
  const age = ageInput.value.trim();

  if (name === "" || profession === "" || age === "") {
    message.style.color = "red";
    message.textContent = "Error : Please Make sure All the fields are filled before adding an employee !";
    return;
  }

  message.style.color = "green";
  message.textContent = "Success : Employee Added!";

  const employee = {
    id: id++,
    name,
    profession,
    age
  };

  employees.push(employee);
  nameInput.value = "";
  professionInput.value = "";
  ageInput.value = "";

  renderEmployees();
});

function renderEmployees() {
  employeesDiv.innerHTML = "";

  if (employees.length === 0) {
    employeesDiv.innerHTML = "<p>You have 0 Employees.</p>";
    return;
  }

  employees.forEach((emp) => {
    const div = document.createElement("div");
    div.classList.add("empBox");

    div.innerHTML = `
      <span>${emp.id}. &nbsp; Name : ${emp.name} &nbsp;&nbsp; Profession : ${emp.profession} &nbsp;&nbsp; Age : ${emp.age}</span>
      <button class="deleteBtn" onclick="deleteEmployee(${emp.id})">Delete User</button>
    `;

    employeesDiv.appendChild(div);
  });
}

function deleteEmployee(empId) {
  employees = employees.filter((emp) => emp.id !== empId);
  renderEmployees();
}
