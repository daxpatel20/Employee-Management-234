const Table = ({ employeeList, setEmployeeList }) => {

  const deleteEmployee = (id) => {
    const filtered = employeeList.filter((_, index) => index !== id);
    setEmployeeList(filtered);
  };

  return (

    <div className="bg-white shadow-lg rounded-xl p-5 overflow-x-auto">

      <table className="w-full text-center">

        <thead className="bg-indigo-600 text-white">

          <tr>
            <th className="py-3">Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {employeeList.length === 0 ? (

            <tr>
              <td colSpan="5" className="py-6 text-gray-400">
                No Employee Added
              </td>
            </tr>

          ) : (

            employeeList.map((emp, index) => (

              <tr key={index} className="border-b hover:bg-gray-100">

                <td className="py-3">{emp.fullName}</td>
                <td>{emp.emailId}</td>
                <td>{emp.dept}</td>
                <td>₹{emp.pay}</td>

                <td>

                  <button
                    onClick={() => deleteEmployee(index)}
                    className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
};

export default Table;