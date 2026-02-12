import React from "react";
import ReactDOM from "react-dom/client";
import PdsApplicantForm from "./pages/PdsApplicantForm";
import HomeApplicationSearch from "./components/HomeApplicationSearch";
import "../css/app.css";

const el = document.getElementById("app");
const homeSearchEl = document.getElementById("home-application-search");

if (el) {
  ReactDOM.createRoot(el).render(
    <React.StrictMode>
      <PdsApplicantForm />
    </React.StrictMode>
  );
}

if (homeSearchEl) {
  ReactDOM.createRoot(homeSearchEl).render(
    <React.StrictMode>
      <HomeApplicationSearch />
    </React.StrictMode>
  );
}
