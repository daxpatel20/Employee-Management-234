import React, { useEffect, useState } from "react";
import Form from "./components/Management";
import Table from "./components/Style";

const App = () => {

  const [employeeList, setEmployeeList] = useState([]);

  useEffect(() => {
    setEmployeeList(JSON.parse(localStorage.getItem("staffData")) || []);
  }, []);

  useEffect(() => {
    localStorage.setItem("staffData", JSON.stringify(employeeList));
  }, [employeeList]);

  return (

    <div className="max-w-5xl mx-auto py-10 px-6">

      <h1 className="text-3xl font-bold text-center mb-8 text-indigo-700">
        Employee Management System
      </h1>

      <Form
        employeeList={employeeList}
        setEmployeeList={setEmployeeList}
      />

      <Table
        employeeList={employeeList}
        setEmployeeList={setEmployeeList}
      />

    </div>

  );
};

export default App;