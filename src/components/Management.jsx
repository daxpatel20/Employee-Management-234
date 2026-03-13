import { useState } from "react";

const Form = ({ employeeList, setEmployeeList }) => {

  const [employeeForm, setEmployeeForm] = useState({
    fullName: "", emailId: "", dept: "", pay: ""
  });

  const handleInput = (e) => {
    setEmployeeForm({
      ...employeeForm,
      [e.target.name]: e.target.value
    });
  };

  const addEmployee = (e) => {
    e.preventDefault();

    setEmployeeList([...employeeList, employeeForm]);

    setEmployeeForm({
      fullName: "", emailId: "", dept: "", pay: ""
    });
  };

  return (
    <form
      onSubmit={addEmployee}
      className="grid md:grid-cols-2 gap-6 mb-10 bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl shadow-xl"
    >

      <input
        type="text" name="fullName" placeholder="Employee Name" value={employeeForm.fullName}
        onChange={handleInput} className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
      />

      <input
        type="email" name="emailId" placeholder="Employee Email" value={employeeForm.emailId} onChange={handleInput} className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
      />


      <select
        name="dept" value={employeeForm.dept} onChange={handleInput} className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
      >
        <option value="">Select Department</option>
        <option value="IT">IT</option>
        <option value="MARKETING">MARKETING</option>
        <option value="ACCOUNT">ACCOUNT</option>
        <option value="SALES">SALES</option>
      </select>


      <input
        type="text" name="pay" placeholder="Salary" value={employeeForm.pay} onChange={handleInput} className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
      />

      <button
        className="col-span-2 bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
      >
        Add Employee
      </button>

    </form>
  );
};

export default Form;