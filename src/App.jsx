import { useEffect, useState } from "react";
import "./App.css";
import ImportData from "./Pages/ImportData";
import { ToastContainer } from "react-toastify";




function App() {
  
    return (
        <>
            <ImportData/>
            <ToastContainer position="top-right" theme="colored" autoClose={5000}/>
        </>
    );
}

export default App;
