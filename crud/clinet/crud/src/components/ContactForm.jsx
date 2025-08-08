import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

function ContactForm() {
  const { id } = useParams(); // get ID from URL if in edit mode

  const isEdit = Boolean(id); // determines if editing or adding

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    address: "",
  });

  // Simulate loading existing contact if in edit mode
  //   useEffect(() => {
  //     if (isEdit) {
  //       // Replace this with actual fetch from API or state
  //       const existingContacts = [
  //         {
  //           id: "1",
  //           first_name: "Alfred",
  //           last_name: "Kuhlman",
  //           email: "alfred@test.com",
  //           phone: "+6286767565656",
  //           address: "Lorem ipsum dolor",
  //         },
  //         // add more mock contacts
  //       ];

  //       const contact = existingContacts.find((c) => c.id === id);
  //       if (contact) {
  //         setFormData(contact);
  //       }
  //     }
  //   }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEdit) {
      console.log("Updating contact:", formData);
    } else {
      console.log("Creating contact:", formData);
    }
    // Perform save or update logic here
  };

  return (
    <main className="py-5">
      <div className="container">
        <div className="row justify-content-md-center">
          <div className="col-md-8">
            <div className="card">
              <div className="card-header card-title">
                <strong>{isEdit ? "Edit Contact" : "Add New Contact"}</strong>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  {/* First Name */}
                  <div className="form-group row">
                    <label
                      htmlFor="first_name"
                      className="col-md-3 col-form-label"
                    >
                      First Name
                    </label>
                    <div className="col-md-9">
                      <input
                        type="text"
                        name="first_name"
                        id="first_name"
                        className="form-control"
                        value={formData.first_name}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Last Name */}
                  <div className="form-group row">
                    <label
                      htmlFor="last_name"
                      className="col-md-3 col-form-label"
                    >
                      Last Name
                    </label>
                    <div className="col-md-9">
                      <input
                        type="text"
                        name="last_name"
                        id="last_name"
                        className="form-control"
                        value={formData.last_name}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="form-group row">
                    <label htmlFor="email" className="col-md-3 col-form-label">
                      Email
                    </label>
                    <div className="col-md-9">
                      <input
                        type="email"
                        name="email"
                        id="email"
                        className="form-control"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="form-group row">
                    <label htmlFor="phone" className="col-md-3 col-form-label">
                      Phone
                    </label>
                    <div className="col-md-9">
                      <input
                        type="text"
                        name="phone"
                        id="phone"
                        className="form-control"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Address */}
                  <div className="form-group row">
                    <label
                      htmlFor="address"
                      className="col-md-3 col-form-label"
                    >
                      Address
                    </label>
                    <div className="col-md-9">
                      <textarea
                        name="address"
                        id="address"
                        rows="3"
                        className="form-control"
                        value={formData.address}
                        onChange={handleChange}
                      ></textarea>
                    </div>
                  </div>

                  {/* Buttons */}
                  <hr />
                  <div className="form-group row mb-0">
                    <div className="col-md-9 offset-md-3">
                      <button type="submit" className="btn btn-primary">
                        Save
                      </button>
                      <Link to="/" className="btn btn-outline-secondary">
                        Cancel
                      </Link>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ContactForm;
