import React, { useState, useEffect } from "react";

const HRDashboard = () => {
  const [activeTab, setActiveTab] = useState("addEmployees");

  /* ---------------------- EMPLOYEE FORM ---------------------- */
  const [form, setForm] = useState({
    name: "",
    email: "",
    skills: "",
    role: "",
    experience: "",
    salary: "",
    des: "",
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setMsg("Adding employee...");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/employee/create`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const text = await response.text();

      if (!response.ok) {
        setMsg("❌ " + text);
        return;
      }

      setMsg("✅ " + text);

      setForm({
        name: "",
        email: "",
        skills: "",
        role: "",
        experience: "",
        salary: "",
        des: "",
      });
    } catch {
      setMsg("❌ Cannot connect to server");
    }
  };

  /* ---------------------- PROJECT MANAGEMENT ---------------------- */
  const [projectTab, setProjectTab] = useState("add");

  const [projectForm, setProjectForm] = useState({
    name: "",
    teamSize: "",
    budget: "",
    duration: "",
    requiredRoles: "",
  });

  const [projectMsg, setProjectMsg] = useState("");
  const [projectList, setProjectList] = useState([]);

  const handleProjectChange = (e) => {
    setProjectForm({ ...projectForm, [e.target.name]: e.target.value });
  };

  const handleProjectSubmit = async () => {
    setProjectMsg("Saving project...");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/projectdetails/add`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(projectForm),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setProjectMsg("❌ " + JSON.stringify(data));
        return;
      }

      setProjectMsg(`✅ Project Added! Project ID: ${data.id}`);

      setProjectList([...projectList, data]);

      setProjectForm({
        name: "",
        teamSize: "",
        budget: "",
        duration: "",
        requiredRoles: "",
      });
    } catch {
      setProjectMsg("❌ Cannot connect to server");
    }
  };

  /* ---------------------- ASSIGN TEAM ---------------------- */
  const [projectIdInput, setProjectIdInput] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  // NEW: Filter tab state
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterRole, setFilterRole] = useState("");
  const [filterSkills, setFilterSkills] = useState("");

  const fetchProjectById = async () => {
    if (!projectIdInput) return;

    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/projectdetails/get/${projectIdInput}`
      );

      if (!res.ok) {
        setSelectedProject(null);
        return;
      }

      const data = await res.json();
      setSelectedProject(data);
    } catch {
      setSelectedProject(null);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-white shadow-lg flex flex-col">
        <div className="p-6 text-2xl font-semibold border-b">HR Dashboard</div>

        <nav className="flex-1 p-4 space-y-3">
          <SidebarButton label="Add Employees" active={activeTab === "addEmployees"} onClick={() => setActiveTab("addEmployees")} />
          <SidebarButton label="Projects" active={activeTab === "projects"} onClick={() => setActiveTab("projects")} />
          <SidebarButton label="Assign Team" active={activeTab === "assignTeam"} onClick={() => setActiveTab("assignTeam")} />
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8 overflow-auto">

        {/* ---------------------- ADD EMPLOYEES ---------------------- */}
        {activeTab === "addEmployees" && (
          <Section title="Add Employees">
            <div className="max-w-xl bg-white shadow-md rounded-lg p-6">
              <InputField label="Name" name="name" value={form.name} onChange={handleChange} />
              <InputField label="Email" name="email" value={form.email} onChange={handleChange} />
              <InputField label="Skills (comma separated)" name="skills" value={form.skills} onChange={handleChange} />
              <InputField label="Role" name="role" value={form.role} onChange={handleChange} />
              <InputField type="number" label="Experience" name="experience" value={form.experience} onChange={handleChange} />
              <InputField type="number" label="Salary" name="salary" value={form.salary} onChange={handleChange} />

              <label className="block font-medium">Designation</label>
              <select name="des" value={form.des} onChange={handleChange} className="w-full px-4 py-2 mb-4 border rounded-md">
                <option value="">Select</option>
                <option value="Manager">Manager</option>
                <option value="Employee">Employee</option>
              </select>

              <button onClick={handleSubmit} className="w-full py-2 bg-blue-600 text-white rounded-md">
                Add Employee
              </button>
              {msg && <p className="mt-3 text-center">{msg}</p>}
            </div>
          </Section>
        )}

        {/* ---------------------- PROJECTS ---------------------- */}
        {activeTab === "projects" && (
          <Section title="Project Management">

            <div className="flex gap-4 mb-6">
              <TabButton title="Add New Project" active={projectTab === "add"} onClick={() => setProjectTab("add")} />
              <TabButton title="View All Projects" active={projectTab === "view"} onClick={() => setProjectTab("view")} />
            </div>

            {projectTab === "add" && (
              <div className="bg-white p-6 rounded-lg shadow space-y-4">
                <InputField name="name" label="Project Name" value={projectForm.name} onChange={handleProjectChange} />
                <InputField name="teamSize" type="number" label="Team Size" value={projectForm.teamSize} onChange={handleProjectChange} />
                <InputField name="requiredRoles" label="Required Roles" value={projectForm.requiredRoles} onChange={handleProjectChange} />
                <InputField name="budget" type="number" label="Budget" value={projectForm.budget} onChange={handleProjectChange} />
                <InputField name="duration" label="Duration (months)" value={projectForm.duration} onChange={handleProjectChange} />

                <button onClick={handleProjectSubmit} className="w-full py-2 bg-blue-600 text-white rounded-md">
                  Add Project
                </button>

                {projectMsg && <p className="text-center">{projectMsg}</p>}
              </div>
            )}

            {projectTab === "view" && (
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl font-semibold mb-4">All Projects</h3>

                {projectList.length === 0 ? (
                  <p className="text-gray-600">No projects added yet.</p>
                ) : (
                  <table className="w-full border text-left">
                    <thead>
                      <tr className="border-b bg-gray-100">
                        <th className="p-2">ID</th>
                        <th className="p-2">Name</th>
                        <th className="p-2">Team</th>
                        <th className="p-2">Roles</th>
                        <th className="p-2">Budget</th>
                        <th className="p-2">Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projectList.map((p, index) => (
                        <tr key={index} className="border-b">
                          <td className="p-2">{p.id}</td>
                          <td className="p-2">{p.name}</td>
                          <td className="p-2">{p.teamSize}</td>
                          <td className="p-2">{p.requiredRoles}</td>
                          <td className="p-2">{p.budget}</td>
                          <td className="p-2">{p.duration}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </Section>
        )}

        {/* ---------------------- ASSIGN TEAM ---------------------- */}
        {activeTab === "assignTeam" && (
          <Section title="Assign Team">

            {/* Search by project ID */}
            <InputField
              label="Enter Project ID"
              name="projectIdInput"
              value={projectIdInput}
              onChange={(e) => setProjectIdInput(e.target.value)}
            />

            <button
              onClick={fetchProjectById}
              className="px-4 py-2 bg-blue-600 text-white rounded-md mb-6"
            >
              Load Project
            </button>

            {/* Show project details */}
            {!selectedProject ? (
              <p className="text-gray-500">No project loaded.</p>
            ) : (
              <div className="bg-white p-6 rounded-lg shadow space-y-4">
                <h3 className="text-xl font-semibold">{selectedProject.name}</h3>
                <p><strong>Team Size:</strong> {selectedProject.teamSize}</p>
                <p><strong>Roles:</strong> {selectedProject.requiredRoles}</p>
                <p><strong>Budget:</strong> {selectedProject.budget}</p>
                <p><strong>Duration:</strong> {selectedProject.duration} months</p>

                {/* FILTER EMPLOYEES BUTTON */}
                <button
                  onClick={() => setFilterOpen(true)}
                  className="px-4 py-2 bg-green-600 text-white rounded-md"
                >
                  Filter Employees
                </button>

                {/* FILTER EMPLOYEES PANEL */}
                {filterOpen && (
                  <div className="mt-6 p-6 bg-gray-50 border rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">Filter Employees</h3>

                    <InputField
                      label="Role"
                      name="filterRole"
                      value={filterRole}
                      onChange={(e) => setFilterRole(e.target.value)}
                    />

                    <InputField
                      label="Skills"
                      name="filterSkills"
                      value={filterSkills}
                      onChange={(e) => setFilterSkills(e.target.value)}
                      placeholder="e.g., Java, React"
                    />

                    <button
                      className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md"
                    >
                      Search
                    </button>

                    <p className="text-xs text-gray-500 mt-2">
                      (Backend API not implemented — will search when provided)
                    </p>
                  </div>
                )}
              </div>
            )}
          </Section>
        )}

      </main>
    </div>
  );
};

/* ---------------- COMPONENTS ---------------- */
const SidebarButton = ({ label, active, onClick }) => (
  <button
    className={`w-full text-left px-4 py-2 rounded-md font-medium ${
      active ? "bg-blue-600 text-white" : "hover:bg-gray-200"
    }`}
    onClick={onClick}
  >
    {label}
  </button>
);

const Section = ({ title, children }) => (
  <div>
    <h2 className="text-2xl font-semibold mb-6">{title}</h2>
    {children}
  </div>
);

const InputField = ({ label, name, value, onChange, type = "text", placeholder }) => (
  <div className="mb-4">
    <label className="block font-medium mb-1">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
    />
  </div>
);

const TabButton = ({ title, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-md ${
      active ? "bg-blue-600 text-white" : "bg-gray-200 hover:bg-gray-300"
    }`}
  >
    {title}
  </button>
);

export default HRDashboard;
