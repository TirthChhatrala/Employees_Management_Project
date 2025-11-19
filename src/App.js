import React, { useState } from "react";

const App = () => {
  // Usestate for handle the data
  const [employees, setEmployees] = useState([]);
  // input fields
  const [formData, setFormData] = useState({
    id: "",
    firstName: "",
    lastName: "",
    jobTitle: "",
    jobDescription: "",
    jobRole: "",
  });
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
// add employee
  const addEmployee = () => {
    if (
      formData.firstName &&
      formData.lastName &&
      formData.jobTitle &&
      formData.jobDescription &&
      formData.jobRole
    ) {
      setEmployees([...employees, { ...formData, id: Date.now() }]);
      setFormData({
        id: "",
        firstName: "",
        lastName: "",
        jobTitle: "",
        jobDescription: "",
        jobRole: "",
      });
    }
  };
// edit employee
  const editEmployee = (employee) => {
    setFormData(employee);
    setIsEditing(true);
  };
// update employee
  const updateEmployee = () => {
    setEmployees(
      employees.map((emp) =>
        emp.id === formData.id
          ? {
              ...emp,
              firstName: formData.firstName,
              lastName: formData.lastName,
              jobTitle: formData.jobTitle,
              jobDescription: formData.jobDescription,
              jobRole: formData.jobRole,
            }
          : emp
      )
    );
    setFormData({
      id: "",
      firstName: "",
      lastName: "",
      jobTitle: "",
      jobDescription: "",
      jobRole: "",
    });
    setIsEditing(false);
  };
// remove employee
  const removeEmployee = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  return (
    <div>
      <h1>Employee Management</h1>
      <div>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
        />
        <input
          type="text"
          name="jobTitle"
          placeholder="Job Title"
          value={formData.jobTitle}
          onChange={handleChange}
        />
        <input
          type="text"
          name="jobDescription"
          placeholder="Job Description"
          value={formData.jobDescription}
          onChange={handleChange}
        />
        <input
          type="text"
          name="jobRole"
          placeholder="Job Role"
          value={formData.jobRole}
          onChange={handleChange}
        />
        {isEditing ? (
          <button onClick={updateEmployee}>Update Employee</button>
        ) : (
          <button onClick={addEmployee}>Add Employee</button>
        )}
      </div>
      <table 
        border="1"
        style={{
          marginTop: "20px",
          width: "90%",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Job Title</th>
            <th>Job Description</th>
            <th>Job Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td>{emp.jobTitle}</td>
              <td>{emp.jobDescription}</td>
              <td>{emp.jobRole}</td>
              <td>
                <button onClick={() => editEmployee(emp)}>Edit</button>
                <button onClick={() => removeEmployee(emp.id)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;