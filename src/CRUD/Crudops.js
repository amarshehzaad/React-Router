import React, { useState } from 'react';
import './App.css';

function App() {
  // --- STATE ---
  const [users, setUsers] = useState([]); // READ: The list of data
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [editingId, setEditingId] = useState(null); // Tracks if we are updating

  // --- OPERATIONS ---

  // CREATE & UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      // UPDATE logic: Find the user by ID and swap their data
      const updatedUsers = users.map((user) =>
        user.id === editingId ? { id: editingId, email, password } : user
      );
      setUsers(updatedUsers);
      setEditingId(null);
    } else {
      // CREATE logic: Add a new user object to the array
      const newUser = {
        id: Date.now(), // Simple unique ID
        email,
        password,
      };
      setUsers([...users, newUser]);
    }

    // Reset fields
    setEmail('');
    setPassword('');
  };

  // DELETE
  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  // PREPARE UPDATE (Fill form with existing data)
  const startEdit = (user) => {
    setEditingId(user.id);
    setEmail(user.email);
    setPassword(user.password);
  };

  return (
    <div className="login-container">
      {/* FORM: Handles Create and Update */}
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>{editingId ? 'Update User' : 'Register User'}</h2>
        
        <div className="input-group">
          <label>Email</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="Enter email"
            required 
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="Enter password"
            required 
          />
        </div>

        <button type="submit" className={editingId ? "update-btn" : ""}>
          {editingId ? 'Save Changes' : 'Add User'}
        </button>
        {editingId && <button onClick={() => {setEditingId(null); setEmail(''); setPassword('');}}>Cancel</button>}
      </form>

      {/* TABLE: Handles Read and Delete */}
      <div className="user-list">
        <h3>User List (Read)</h3>
        {users.length === 0 ? <p>No users found.</p> : (
          <table>
            <thead>
              <tr>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.email}</td>
                  <td>
                    <button onClick={() => startEdit(user)}>Edit</button>
                    <button onClick={() => deleteUser(user.id)} style={{backgroundColor: 'red'}}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;