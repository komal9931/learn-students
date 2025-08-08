import React, { useState } from "react";
import ContactRow from "./ContactRow";
import { Link } from "react-router-dom";

const contacts = [
  {
    id: 1,
    firstName: "Alfred",
    lastName: "Kuhlman",
    email: "alfred@test.com",
    phone: "98989898",
  },
  {
    id: 2,
    firstName: "Frederick",
    lastName: "Jerde",
    email: "frederick@test.com",
    phone: "54545454",
  },
  {
    id: 3,
    firstName: "Joannie",
    lastName: "McLaughlin",
    email: "joannie@test.com",
    phone: "75757575",
  },
  {
    id: 4,
    firstName: "Odie",
    lastName: "Koss",
    email: "odie@test.com",
    phone: "64646464",
  },
  {
    id: 5,
    firstName: "Edna",
    lastName: "Ondricka",
    email: "edna@test.com",
    phone: "58595858",
  },
  {
    id: 6,
    firstName: "New",
    lastName: "User",
    email: "new@test.com",
    phone: "11112222",
  },
  {
    id: 7,
    firstName: "Test",
    lastName: "Person",
    email: "test@test.com",
    phone: "33334444",
  },
];

function ContactTable() {
  const [currentPage, setCurrentPage] = useState(1);
  const contactsPerPage = 5;

  const indexOfLast = currentPage * contactsPerPage;
  const indexOfFirst = indexOfLast - contactsPerPage;
  const currentContacts = contacts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(contacts.length / contactsPerPage);

  const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <main className="py-5">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="card">
              <div className="bg-secondary card-header card-title">
                <div className="d-flex justify-content-between align-items-center">
                  <h2 className="mb-0">All Contacts</h2>
                  <Link to="/add" className="btn btn-success">
                    <i className="fa fa-plus-circle"></i> Add New
                  </Link>
                </div>
              </div>
              <div className="card-body">
                <table className="table table-striped table-hover">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentContacts.map((contact, index) => (
                      <ContactRow
                        key={contact.id}
                        {...contact}
                        index={indexOfFirst + index + 1}
                      />
                    ))}
                  </tbody>
                </table>

                {/* Pagination Buttons */}
                <div className="d-flex justify-content-between mt-3">
                  <button
                    className="btn btn-outline-primary"
                    onClick={handlePrev}
                    disabled={currentPage === 1}
                  >
                    &laquo; Previous
                  </button>
                  <span className="align-self-center">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    className="btn btn-outline-primary"
                    onClick={handleNext}
                    disabled={currentPage === totalPages}
                  >
                    Next &raquo;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ContactTable;
