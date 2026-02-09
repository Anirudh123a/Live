import React, { useState } from "react";
import "./HackathonForm.css";

export default function HackathonForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    department: "",
    year: "",
    teamName: "",
    membersCount: "",
    projectTitle: "",
  });

  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setMsg("");
    setMsgType("");
    setLoading(true);

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;

    if (!emailPattern.test(formData.email)) {
      setMsg("❌ Please enter a valid email address!");
      setMsgType("error");
      setLoading(false);
      return;
    }

    if (!phonePattern.test(formData.phone)) {
      setMsg("❌ Phone number must be exactly 10 digits!");
      setMsgType("error");
      setLoading(false);
      return;
    }

    if (formData.membersCount < 2 || formData.membersCount > 4) {
      setMsg("❌ Members count must be between 2 and 4!");
      setMsgType("error");
      setLoading(false);
      return;
    }

    try {
      const apiUrl = import.meta.env.VITE_GOOGLE_SHEET_API;

      if (!apiUrl) {
        setMsg("❌ API URL Missing! Check your .env file.");
        setMsgType("error");
        setLoading(false);
        return;
      }

      // ✅ FIXED FETCH (NO HEADERS, NO CORS ISSUE)
      const response = await fetch(apiUrl, {
        method: "POST",
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.status === "success") {
        setMsg("✅ Registration Successful!");
        setMsgType("success");

        setFormData({
          name: "",
          email: "",
          phone: "",
          college: "",
          department: "",
          year: "",
          teamName: "",
          membersCount: "",
          projectTitle: "",
        });
      } else {
        setMsg("❌ " + result.message);
        setMsgType("error");
      }
    } catch (error) {
      console.log("Fetch Error:", error);
      setMsg("❌ Server Error! Script not responding / CORS issue.");
      setMsgType("error");
    }

    setLoading(false);
  };

  return (
    <div>
      <h2 className="formTitle">Team Registration</h2>
      <p className="formDesc">
        Fill the form carefully. Your details will be used only for hackathon
        registration.
      </p>

      <form onSubmit={handleSubmit} className="form">
        <div className="inputGroup">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid2">
          <div className="inputGroup">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="example@gmail.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="inputGroup">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              placeholder="10 digit number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="inputGroup">
          <label>College Name</label>
          <input
            type="text"
            name="college"
            placeholder="Enter your college name"
            value={formData.college}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid2">
          <div className="inputGroup">
            <label>Department</label>
            <input
              type="text"
              name="department"
              placeholder="Eg: CSE"
              value={formData.department}
              onChange={handleChange}
              required
            />
          </div>

          <div className="inputGroup">
            <label>Year</label>
            <input
              type="text"
              name="year"
              placeholder="Eg: 2nd Year"
              value={formData.year}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="inputGroup">
          <label>Team Name</label>
          <input
            type="text"
            name="teamName"
            placeholder="Enter your team name"
            value={formData.teamName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid2">
          <div className="inputGroup">
            <label>Members Count</label>
            <input
              type="number"
              name="membersCount"
              placeholder="2 - 4"
              value={formData.membersCount}
              onChange={handleChange}
              min="2"
              max="4"
              required
            />
          </div>

          <div className="inputGroup">
            <label>Project Title</label>
            <input
              type="text"
              name="projectTitle"
              placeholder="Enter project title"
              value={formData.projectTitle}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button type="submit" className="submitBtn" disabled={loading}>
          {loading ? "Submitting..." : "Submit Registration 🚀"}
        </button>

        {msg && <div className={`message ${msgType}`}>{msg}</div>}
      </form>
    </div>
  );
}
