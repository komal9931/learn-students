import React from "react";
import ContactDetails from "../components/ContactDetails";

function ViewContactPage() {
  // You can replace this with dynamic data from API or context later
  const contact = {
    firstName: "Alfred",
    lastName: "Kuhlman",
    email: "alfred@test.com",
    phone: "+6286767565656",
    address: "Lorem ipsum dolor",
  };

  return <ContactDetails contact={contact} />;
}

export default ViewContactPage;
