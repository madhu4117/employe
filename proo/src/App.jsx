import "./App.css";

function App() {
  const employees = [
    {
      id: "EMP001",
      name: "John Smith",
      department: "HR",
      position: "HR Manager",
      email: "john.smith@company.com",
      phone: "555-123-4567",
      joiningDate: "2020-03-15",
      salary: "$65,000",
    },
    {
      id: "EMP002",
      name: "Sarah Johnson",
      department: "IT",
      position: "Software Engineer",
      email: "sarah.j@company.com",
      phone: "555-234-5678",
      joiningDate: "2021-07-01",
      salary: "$80,000",
    },
    {
      id: "EMP003",
      name: "David Lee",
      department: "Sales",
      position: "Sales Executive",
      email: "david.lee@company.com",
      phone: "555-345-6789",
      joiningDate: "2019-11-10",
      salary: "$58,000",
    },
  ];

  return (
    <div className="container">
      <h1>Employee Details</h1>
      <table>
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Position</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Date of Joining</th>
            <th>Salary</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.position}</td>
              <td>{emp.email}</td>
              <td>{emp.phone}</td>
              <td>{emp.joiningDate}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;