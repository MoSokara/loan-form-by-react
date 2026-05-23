import "./App.css";
import { useState } from "react";

function App() {
  let [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    age: "",
    employed: false,
    salary: "",
  });

  function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitted(false);

    document.querySelector("button[type='submit']").disabled = true;

    if (handleSubmissionMessage()) {
      setIsSubmitted(true);
      console.log("Form Data:", formData);
    }

    setTimeout(() => {
      document.querySelector("button[type='submit']").disabled = false;
    }, 3000);
  }

  function handleSubmissionMessage() {
    const messageElement = document.createElement("div");
    messageElement.className = "submission-message";
    const messageText = document.createElement("p");
    messageElement.appendChild(messageText);
    document.getElementById("loan-form").appendChild(messageElement);
    messageElement.style.display = "none";
    let isSuccess = true;

    setTimeout(() => {
      messageElement.style.display = "none";
    }, 3000);

    if (
      formData.name === "" ||
      formData.phone === "" ||
      formData.age === "" ||
      (formData.employed && formData.salary === "")
    ) {
      isSuccess = false;
      messageElement.classList.add("error");
      messageElement.querySelector("p").textContent =
        "Please fill out all fields correctly.";
      messageElement.style.display = "block";
      return isSuccess;
    }

    if (!formData.phone || !/^\d{11}$/.test(formData.phone)) {
      isSuccess = false;
      messageElement.classList.add("warning");
      messageElement.querySelector("p").textContent =
        "Phone number format is invalid. It must contain 11 digits.";
      messageElement.style.display = "block";
      return isSuccess;
    }

    if (!formData.age || formData.age < 18 || formData.age > 65) {
      isSuccess = false;
      messageElement.classList.add("warning");
      messageElement.querySelector("p").textContent =
        "Age must be between 18 and 65.";
      messageElement.style.display = "block";
      return isSuccess;
    }

    if (isSuccess) {
      messageElement.classList.add("success");
      messageElement.querySelector("p").textContent =
        "Form submitted successfully!";
      messageElement.style.display = "block";
      return isSuccess;
    }
  }

  return (
    <>
      <h1 className="title">Register for a Loan</h1>

      <form id="loan-form" onSubmit={handleSubmit}>
        <div id="name-field">
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            onInput={() => setIsSubmitted(false)}
          />
        </div>
        <div id="phone-field">
          <label htmlFor="phone">Phone:</label>
          <input
            id="phone"
            type="number"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
            onInput={() => setIsSubmitted(false)}
          />
        </div>
        <div id="age-field">
          <label htmlFor="age">Age:</label>
          <input
            id="age"
            type="number"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            onInput={() => setIsSubmitted(false)}
          />
        </div>
        <div id="employment-field">
          <label htmlFor="employed">Are you employed?</label>
          <input
            id="employed"
            type="checkbox"
            checked={formData.employed}
            onChange={(e) => {
              setFormData({ ...formData, employed: e.target.checked });
              setIsSubmitted(false);
            }}
          />
        </div>
        <div
          id="salary-field"
          style={{ display: formData.employed ? "flex" : "none" }}
        >
          <label htmlFor="salary">Salary:</label>
          <select
            id="salary"
            value={formData.salary}
            onChange={(e) => {
              setFormData({ ...formData, salary: e.target.value });
              setIsSubmitted(false);
            }}
          >
            <option value="" disabled>
              Select Salary Range
            </option>
            <option value="0-50000">0-50,000</option>
            <option value="50000-100000">50,000-100,000</option>
            <option value="100000+">100,000+</option>
          </select>
        </div>
        <button type="submit">Submit</button>
      </form>

      <div
        id="output-section"
        style={{ display: isSubmitted ? "block" : "none" }}
      >
        <h2>Form Output:</h2>
        <p>Name: {formData.name}</p>
        <p>Phone: {formData.phone}</p>
        <p>Age: {formData.age}</p>
        <p>Employed: {formData.employed ? "Yes" : "No"}</p>
        {formData.employed && <p>Salary: {formData.salary}</p>}
      </div>
    </>
  );
}

export default App;
