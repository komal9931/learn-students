import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ContactForm from "./components/ContactForm";
import ContactTable from "./components/ContactTable";
import ViewContactPage from "./components/ViewContactPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ContactTable />} />
        <Route path="/add" element={<ContactForm />} />
        <Route path="/view/:id" element={<ViewContactPage />} />
        <Route path="/add/:id" element={<ContactForm />} />
        <Route path="/update/:id" element={<ContactForm />} />
      </Routes>
    </Router>
  );
}

export default App;
