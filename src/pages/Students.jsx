import { useState } from "react";

function Students() {

  const [students, setStudents] = useState([
    {
      id: Date.now(),
      name: "Pratik",
      email: "pratik@gmail.com",
      course: "BPT"
    },
    {
      id: Date.now() + 1,
      name: "Puskar",
      email: "puskar@gmail.com",
      course: "B.Tech"
    },
    {
      id: Date.now() + 2,
      name: "Aarav",
      email: "aarav@gmail.com",
      course: "MCA"
    }
  ]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  const [search, setSearch] = useState("");
  const [filterCourse, setFilterCourse] = useState("All");

  const [editId, setEditId] = useState(null);


  // Add / Update Student

  const handleAddStudent = () => {

    if (!name || !email || !course) return;

    if (editId) {

      setStudents(
        students.map((s) =>
          s.id === editId
            ? { ...s, name, email, course }
            : s
        )
      );

      setEditId(null);

    } else {

      const newStudent = {
        id: Date.now(),
        name,
        email,
        course
      };

      setStudents([...students, newStudent]);

    }

    setName("");
    setEmail("");
    setCourse("");

  };


  // Delete Student

  const handleDelete = (id) => {

    setStudents(
      students.filter((s) => s.id !== id)
    );

  };


  // Edit Student

  const handleEdit = (student) => {

    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);

    setEditId(student.id);

  };


  // Filter Logic

  const filteredStudents = students.filter((student) => {

    const matchesSearch =
      student.name
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCourse =
      filterCourse === "All" ||
      student.course === filterCourse;

    return matchesSearch && matchesCourse;

  });


  return (

    <div className="space-y-6">

      {/* Title */}

      <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
        Students
      </h1>


      {/* Add Student Form */}

      <div className="bg-white p-4 rounded-xl shadow border border-gray-200 flex gap-3">

        <input
          type="text"
          placeholder="Name"
          className="border border-gray-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="border border-gray-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Course"
          className="border border-gray-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />

        <button
          onClick={handleAddStudent}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {editId ? "Update" : "Add"}
        </button>

      </div>


      {/* Search + Filter */}

      <div className="flex gap-3">

        <input
          type="text"
          placeholder="Search student..."
          className="border border-gray-300 p-2 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={filterCourse}
          onChange={(e) =>
            setFilterCourse(e.target.value)
          }
        >
          <option>All</option>
          <option>BPT</option>
          <option>B.Tech</option>
          <option>MCA</option>
        </select>

      </div>


      {/* Table */}

      <div className="bg-white rounded-xl shadow border border-gray-200 overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100 text-gray-600 uppercase text-sm">

            <tr>

              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Course</th>
              <th className="p-3 text-left">Actions</th>

            </tr>

          </thead>


          <tbody>

            {filteredStudents.length === 0 && (

              <tr>

                <td
                  colSpan="5"
                  className="text-center p-6 text-gray-500"
                >
                  No students found
                </td>

              </tr>

            )}


            {filteredStudents.map((student) => (

              <tr
                key={student.id}
                className="border-t hover:bg-gray-50 transition"
              >

                <td className="p-3">
                  {student.id}
                </td>

                <td className="p-3">
                  {student.name}
                </td>

                <td className="p-3">
                  {student.email}
                </td>

                <td className="p-3">
                  {student.course}
                </td>

                <td className="p-3 space-x-2">

                  <button
                    onClick={() =>
                      handleEdit(student)
                    }
                    className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(student.id)
                    }
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default Students;