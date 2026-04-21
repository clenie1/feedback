import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({ course_id: '', rating: 5, comment: '' });
  const [reports, setReports] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3000/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        alert("Feedback Sent!");
        setFormData({ course_id: '', rating: 5, comment: '' }); 
        fetchReports();
      }
    } catch (error) {
      console.error("Error submitting feedback:", error);
    }
  };
const fetchReports = async () => {
  try {
    const response = await fetch('http://localhost:3000/api/reports');
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
  
  } catch (error) {
    console.error("Error fetching reports:", error);
  }
};

  useEffect(() => { fetchReports(); }, []);

  return (
    <div className="container-fluid">
      <div className="main-wrapper">
        <header className="header">
          <h1>Course Evaluation System</h1>
          <p>Help us improve your learning experience</p>
        </header>

        <div className="grid-layout">
         
          <section className="card form-card">
            <h3 className="card-title text-blue">Submit Feedback</h3>
            <form onSubmit={handleSubmit} className="form-group">
              <div className="input-block">
                <label>Course</label>
                <select 
                  name="course_id" 
                  value={formData.course_id}
                  onChange={handleChange} 
                  required 
                  className="input-field"
                >
                  <option value="">Select Course</option>
                  <option value="DB101">Database Systems</option>
                  <option value="WEB202">Web Programming</option>
                  <option value="PY101">Python Programming</option>
                  <option value="DRT202">Dart Programming</option>
                  <option value="ML2000">Machine learning</option>
                </select>
              </div>

              <div className="input-block">
                <label>Rating (1-5)</label>
                <input 
                  type="number" 
                  name="rating" 
                  min="1" 
                  max="5" 
                  value={formData.rating}
                  onChange={handleChange} 
                  className="input-field"
                />
              </div>

              <div className="input-block">
                <label>Comments</label>
                <textarea 
                  name="comment" 
                  value={formData.comment}
                  onChange={handleChange} 
                  placeholder="Share your thoughts..." 
                  className="input-field textarea"
                ></textarea>
              </div>

              <button type="submit" className="btn-submit">
                Submit Feedback
              </button>
            </form>
          </section>

          <section className="card table-card">
            <h3 className="card-title text-green">Course Performance Reports</h3>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Course ID</th>
                    <th>Avg Rating</th>
                    <th>Total Responses</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.length > 0 ? reports.map((report) => (
                    <tr key={report._id}>
                      <td className="font-bold">{report._id}</td>
                      <td>
                        <span className={`badge ${report.avgRating >= 4 ? 'badge-high' : 'badge-low'}`}>
                          {report.avgRating.toFixed(1)} / 5.0
                        </span>
                      </td>
                      <td>{report.count}</td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="3" className="empty-state">No data available yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;