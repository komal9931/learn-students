import React from "react";
import { Link } from "react-router-dom";

function ContactRow({ id, firstName, lastName, email, phone }) {
  return (
    <tr>
      <td>{id}</td>
      <td>{firstName}</td>
      <td>{lastName}</td>
      <td>{email}</td>
      <td>{phone}</td>
      <td width="150" className="mx-3">
        <Link
          to={`/view/${id}`}
          className="btn mx-1 btn-sm btn-circle btn-outline-info"
          title="Show"
        >
          <i className="fa fa-eye"></i>
        </Link>
        <Link
          to={`/add/${id}`}
          className="btn mx-1 btn-sm btn-circle btn-outline-secondary"
          title="Edit"
        >
          <i className="fa fa-edit"></i>
        </Link>
        <button
          className="btn mx-1 btn-sm btn-circle btn-outline-danger"
          title="Delete"
          onClick={() => window.confirm("Are you sure?")}
        >
          <i className="fa fa-times"></i>
        </button>
      </td>
    </tr>
  );
}

export default ContactRow;
