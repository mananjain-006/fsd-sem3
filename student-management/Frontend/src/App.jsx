
import { useEffect, useState } from 'react';
import './App.css';
import Login from './Login';

const API = 'https://student-management-backend-rusa.onrender.com/api/students';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(
        Boolean(localStorage.getItem('adminToken'))
    );

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        age: '',
        course: ''
    });

    const fetchStudents = async () => {
        try {
            const response = await fetch(API);
            const data = await response.json();

            if (!response.ok) throw new Error('Unable to fetch');

            setStudents(data);
        } catch (error) {
            setMessage('Unable to load students. Check backend.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isLoggedIn) {
            fetchStudents();
        }
    }, [isLoggedIn]);

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        setIsLoggedIn(false);
        setStudents([]);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const resetForm = () => {
        setEditingId(null);
        setFormData({
            name: '',
            email: '',
            age: '',
            course: ''
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const url = editingId ? `${API}/${editingId}` : API;
        const method = editingId ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ...formData,
                    age: Number(formData.age)
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || 'Operation failed');
                return;
            }

            setMessage(
                editingId
                    ? 'Student updated successfully!'
                    : 'Student added successfully!'
            );

            resetForm();
            await fetchStudents();

        } catch (error) {
            setMessage('Server connection failed!');
        }
    };

    const handleEdit = (student) => {
        setEditingId(student._id);

        setFormData({
            name: student.name,
            email: student.email,
            age: student.age,
            course: student.course
        });

        setMessage('');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this student?')) {
            return;
        }

        try {
            const response = await fetch(`${API}/${id}`, {
                method: 'DELETE'
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || 'Delete failed');
                return;
            }

            setMessage('Student deleted successfully!');

            if (editingId === id) resetForm();

            await fetchStudents();

        } catch (error) {
            setMessage('Server connection failed!');
        }
    };

    const filteredStudents = students.filter((student) => {
        const search = searchTerm.toLowerCase();

        return (
            student.name.toLowerCase().includes(search) ||
            student.email.toLowerCase().includes(search) ||
            student.course.toLowerCase().includes(search)
        );
    });

    // Show Login Page if admin is not logged in
    if (!isLoggedIn) {
        return <Login onLogin={() => setIsLoggedIn(true)} />;
    }

    return (
        <div className="dashboard">

            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-icon">🎓</div>
                    <h2>EduManage</h2>
                </div>

                <p className="menu-label">MAIN MENU</p>

                <a href="#dashboard" className="nav-link active">
                    <span>▦</span> Dashboard
                </a>

                <a href="#students" className="nav-link">
                    <span>👥</span> Students
                </a>

                <a href="#add-student" className="nav-link">
                    <span>＋</span> Add Student
                </a>

                <div className="sidebar-bottom">
                    <div className="profile">
                        <div className="profile-avatar">M</div>
                        <div>
                            <strong>Admin</strong>
                            <small>Administrator</small>
                        </div>
                    </div>
                </div>
            </aside>

            <main className="main-content" id="dashboard">

                <header className="topbar">
                    <div>
                        <h1>Dashboard</h1>
                        <p>Welcome to your Student Management System</p>
                    </div>

                    <div className="admin-tag">
                        <span>●</span> Admin Panel
                    </div>

                    <button className="secondary-btn" onClick={handleLogout}>
                        Logout
                    </button>
                </header>

                <section className="stats-grid">

                    <div className="stat-card">
                        <div className="stat-icon blue">👨‍🎓</div>
                        <div>
                            <p>Total Students</p>
                            <h2>{students.length}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon green">📚</div>
                        <div>
                            <p>Total Courses</p>
                            <h2>{new Set(students.map(s => s.course)).size}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon orange">🔍</div>
                        <div>
                            <p>Search Results</p>
                            <h2>{filteredStudents.length}</h2>
                        </div>
                    </div>

                </section>

                <section className="content-card" id="add-student">
                    <div className="section-heading">
                        <div>
                            <h2>{editingId ? 'Update Student' : 'Add New Student'}</h2>
                            <p>Enter student information below</p>
                        </div>
                    </div>

                    <form className="student-form" onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Enter student name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter email address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Age</label>
                            <input
                                type="number"
                                name="age"
                                placeholder="Enter age"
                                min="1"
                                value={formData.age}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Course</label>
                            <input
                                type="text"
                                name="course"
                                placeholder="Enter course"
                                value={formData.course}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="primary-btn">
                                {editingId ? 'Update Student' : '+ Add Student'}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    className="secondary-btn"
                                    onClick={resetForm}
                                >
                                    Cancel
                                </button>
                            )}
                        </div>

                    </form>

                    {message && <p className="message">{message}</p>}
                </section>

                <section className="content-card" id="students">

                    <div className="section-heading records-heading">
                        <div>
                            <h2>Student Records</h2>
                            <p>Manage all registered students</p>
                        </div>

                        <div className="record-count">
                            {filteredStudents.length} Records
                        </div>
                    </div>

                    <div className="search-box">
                        <span>⌕</span>
                        <input
                            type="text"
                            placeholder="Search by name, email or course..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {loading ? (
                        <p className="empty-message">Loading students...</p>
                    ) : filteredStudents.length === 0 ? (
                        <p className="empty-message">No matching students found.</p>
                    ) : (
                        <div className="table-wrapper">
                            <table>
                                <thead>
                                    <tr>
                                        <th>STUDENT NAME</th>
                                        <th>EMAIL ADDRESS</th>
                                        <th>AGE</th>
                                        <th>COURSE</th>
                                        <th>ACTIONS</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredStudents.map((student) => (
                                        <tr key={student._id}>
                                            <td>
                                                <div className="student-name">
                                                    <div className="student-avatar">
                                                        {student.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <strong>{student.name}</strong>
                                                </div>
                                            </td>

                                            <td>{student.email}</td>
                                            <td>{student.age}</td>

                                            <td>
                                                <span className="course-badge">
                                                    {student.course}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="actions">
                                                    <button
                                                        className="edit-btn"
                                                        onClick={() => handleEdit(student)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        className="delete-btn"
                                                        onClick={() => handleDelete(student._id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                </section>

                <footer className="footer">
                    <p>© 2026 Student Management System | Built with MERN Stack</p>
                </footer>

            </main>
        </div>
    );
}

export default App;
