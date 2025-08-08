import React from "react";
import { Link } from "react-router-dom";

function ContactDetails({ contact }) {
  return (
    <div className="container py-5">
      <div className="row justify-content-md-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header card-title">
              <strong>Contact Details</strong>
            </div>
            <div className="card-body">
              <div className="form-group row">
                <label className="col-md-3 col-form-label">First Name</label>
                <div className="col-md-9">
                  <p className="form-control-plaintext text-muted">
                    {contact.firstName}
                  </p>
                </div>
              </div>

              <div className="form-group row">
                <label className="col-md-3 col-form-label">Last Name</label>
                <div className="col-md-9">
                  <p className="form-control-plaintext text-muted">
                    {contact.lastName}
                  </p>
                </div>
              </div>

              <div className="form-group row">
                <label className="col-md-3 col-form-label">Email</label>
                <div className="col-md-9">
                  <p className="form-control-plaintext text-muted">
                    {contact.email}
                  </p>
                </div>
              </div>

              <div className="form-group row">
                <label className="col-md-3 col-form-label">Phone</label>
                <div className="col-md-9">
                  <p className="form-control-plaintext text-muted">
                    {contact.phone}
                  </p>
                </div>
              </div>

              <div className="form-group row">
                <label className="col-md-3 col-form-label">Address</label>
                <div className="col-md-9">
                  <p className="form-control-plaintext text-muted">
                    {contact.address}
                  </p>
                </div>
              </div>

              <hr />

              <div className="form-group row mb-0">
                <div className="col-md-9 offset-md-3">
                  <Link to="/update/1" className="btn btn-info">
                    Update
                  </Link>{" "}
                  <button className="btn btn-outline-danger">Delete</button>{" "}
                  <Link to="/" className="btn btn-outline-secondary">
                    Cancel
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactDetails;
