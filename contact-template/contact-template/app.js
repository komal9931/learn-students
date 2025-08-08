const form = document.getElementById("contactForm");

// Save form data to localStorage
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(form);
    const newContact = Object.fromEntries(formData.entries());

    newContact.id = Date.now();
    console.log(newContact);

    const storedContacts = localStorage.getItem("contactList");
    const contactList = storedContacts ? JSON.parse(storedContacts) : [];

    contactList.push(newContact);
    localStorage.setItem("contactList", JSON.stringify(contactList));

    form.reset();
    alert("Contact saved!");
  });
}

// Pagination Variables
let currentPage = 1;
const itemsPerPage = 3;

// Load and render contacts on page load
document.addEventListener("DOMContentLoaded", function () {
  renderTable();
});

// Render paginated table
function renderTable() {
  const contactTableBody = document.querySelector("tbody");
  const paginationContainer = document.querySelector(".pagination");

  if (!contactTableBody || !paginationContainer) return;

  const contactList = JSON.parse(localStorage.getItem("contactList")) || [];
  const totalItems = contactList.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Slice the current page's items
  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const currentContacts = contactList.slice(start, end);

  // Clear table and re-render
  contactTableBody.innerHTML = "";
  currentContacts.forEach((contact, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${start + index + 1}</td>
      <td>${contact.first_name}</td>
      <td>${contact.last_name}</td>
      <td>${contact.email}</td>
      <td>${contact.phone}</td>
      <td width="150">
        <a href="show.html" class="btn btn-sm btn-circle btn-outline-info" title="Show"><i class="fa fa-eye"></i></a>

        <a href="#" class="btn btn-sm btn-circle btn-outline-secondary" title="Edit" onclick="editContact(${
          contact.id
        })">
  <i class="fa fa-edit"></i>
</a>

        <a href="#" class="btn btn-sm btn-circle btn-outline-danger" title="Delete" onclick="deleteContact(${
          contact.id
        })"><i class="fa fa-times"></i></a>
      </td>
    `;

    contactTableBody.appendChild(row);
  });

  // Render pagination
  renderPagination(totalPages);
}

// Render pagination controls
function renderPagination(totalPages) {
  const paginationContainer = document.querySelector(".pagination");
  if (!paginationContainer) return;

  paginationContainer.innerHTML = "";

  const prevClass = currentPage === 1 ? "disabled" : "";
  const nextClass = currentPage === totalPages ? "disabled" : "";

  // Previous button
  paginationContainer.innerHTML += `
    <li class="page-item ${prevClass}">
      <a class="page-link" href="#" onclick="changePage(${
        currentPage - 1
      })">Previous</a>
    </li>
  `;

  // Page numbers
  for (let i = 1; i <= totalPages; i++) {
    const active = currentPage === i ? "active" : "";
    paginationContainer.innerHTML += `
      <li class="page-item ${active}">
        <a class="page-link" href="#" onclick="changePage(${i})">${i}</a>
      </li>
    `;
  }

  // Next button
  paginationContainer.innerHTML += `
    <li class="page-item ${nextClass}">
      <a class="page-link" href="#" onclick="changePage(${
        currentPage + 1
      })">Next</a>
    </li>
  `;
}

// Change page function
function changePage(page) {
  const contactList = JSON.parse(localStorage.getItem("contactList")) || [];
  const totalPages = Math.ceil(contactList.length / itemsPerPage);

  if (page < 1 || page > totalPages) return;

  currentPage = page;
  renderTable();
}

// Delete contact
function deleteContact(id) {
  if (!confirm("Are you sure?")) return;

  const contactList = JSON.parse(localStorage.getItem("contactList")) || [];
  const updatedList = contactList.filter((contact) => contact.id !== id);

  localStorage.setItem("contactList", JSON.stringify(updatedList));

  // If last contact of last page is deleted, go to previous page
  const totalPages = Math.ceil(updatedList.length / itemsPerPage);
  if (currentPage > totalPages) currentPage = totalPages;

  renderTable();
}
