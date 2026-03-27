const employees = [
  {
    id: 1,
    name: "Hà Duy Thành",
    date: "24/09/2007",
    email: "duythanhcute11@gmail.com",
    price: 1000000,
    active: "ACTIVE",
  },
  {
    id: 2,
    name: "Nguyễn Xuân Sơn",
    date: "10/10/2007",
    email: "xuanson1010@gmail.com",
    price: 1000000,
    active: "INACTIVE",
  },
];

localStorage.setItem("employees", JSON.stringify(employees));

let indexEdit = null;

const tbodyElement = document.querySelector("#tbody");
const formElement = document.querySelector("#form");
const btnAddElement = document.querySelector("#btn-add");
const btnCLoseElement = document.querySelector("#btn-close");
const btnAddedElement = document.querySelector("#btn-added");
const nameElement = document.querySelector("#name");
const dateElement = document.querySelector("#date");
const emailElement = document.querySelector("#email");
const priceElement = document.querySelector("#price");
const statusSelect = document.querySelector("#status");
const inputSearchElement = document.querySelector("#input-search");

const employeess = JSON.parse(localStorage.getItem("employees")) || [];

const renderEmployees = () => {
  if (Array.isArray(employeess)) {
    let employeesHTML = ``;
    employeess.forEach((element, index) => {
      employeesHTML += `
        <tr>
          <td>${element.id}</td>
          <td>${element.name}</td>
          <td>${element.date}</td>
          <td>${element.email}</td>
          <td>${element.price}</td>
          <td>${element.active === "ACTIVE" ? "Đang hoạt động" : "Ngừng hoạt động"}</td>
          <td>
            <button onclick="handleEdit(${index})">Sửa</button>
            <button onclick="handleDelete(${index})">Xóa</button>
          </td>
        </tr>
    `;
    });
    tbodyElement.innerHTML = employeesHTML;
  }
};

const validateEmail = (email) => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
    );
};

btnAddElement.addEventListener("click", () => {
  formElement.style.display = "block";
});

btnCLoseElement.addEventListener("click", () => {
  formElement.style.display = "none";
});

// Them nhan vien
formElement.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!nameElement.value) {
    alert("Ho va ten khong dung");
    return;
  }
  if (!dateElement.value) {
    alert("Ngay sinh khong dung");
    return;
  }
  if (!emailElement.value) {
    alert("Email khong duoc de trong");
    return;
  } else {
    if (validateEmail(emailElement.value) == null) {
      alert("Email Khong dung dinh dang!");
      return;
    }
  }
  if (!priceElement.value) {
    alert("Luong khong duoc de trong");
    return;
  } else {
    if (priceElement.value < 0) {
      alert("Luong khong duoc be hon 0");
      return;
    }
  }

  const newEmployees = {
    id:
      indexEdit || indexEdit === 0
        ? employeess[indexEdit].id
        : employees.length + 1,
    name: nameElement.value,
    date: dateElement.value,
    email: emailElement.value,
    price: priceElement.value,
    active: statusSelect.value,
  };

  if (indexEdit || indexEdit === 0) {
    employeess[indexEdit] = newEmployees;
  } else {
    employeess.unshift(newEmployees);
  }

  localStorage.setItem("employees", JSON.stringify(employeess));

  renderEmployees();

  formElement.style.display = "none";

  formElement.reset();

  btnAddedElement.textContent = "Thêm";
});

// Xoa nhan vien
const handleDelete = (index) => {
  const isConfirm = confirm(`Bạn có muốn xóa ${employeess[index].name} không?`);
  if (isConfirm) {
    employeess.splice(index, 1);

    localStorage.setItem("employees", JSON.stringify(employeess));

    renderEmployees();
  }
};

// Sua nhan vien
const handleEdit = (index) => {
  formElement.style.display = "block";

  nameElement.value = employeess[index].name;
  dateElement.value = employeess[index].date;
  emailElement.value = employeess[index].email;
  priceElement.value = employeess[index].price;
  statusSelect.value = employeess[index].status;

  btnAddedElement.textContent = "Cập nhật";

  indexEdit = index;
};

inputSearchElement.addEventListener("input", (event) => {
  const resultSearch = employeess.filter((element) => {
    return element.name.toLowerCase().include(event.target.value);
  });
});

renderEmployees();
