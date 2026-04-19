import { useState } from "react";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";

const COURSES = [
    "CS101 - Bachelor of Science in Information Technology ",
    "CS201 - Bachelor of Science in Computer Science",
    "CS301 - Bachelor of Science in Computer Engineering",
];

export default function Feedback() {
  const [form, setForm] = useState({
    studentName: "",
    course: "",
    rating: "",
    comments: "",
  });

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.studentName || !form.course || !form.rating || !form.comments) {
      setSuccess(false);
      setMessage("All fields are required.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, rating: Number(form.rating) }),
      });

      const data = await res.json();
      setSuccess(true);
      setMessage(data.message || "Feedback submitted!");
      setForm({ studentName: "", course: "", rating: "", comments: "" });
    } catch {
      setSuccess(false);
      setMessage("Error connecting to server.");
    }
  };

  const handleClear = () => {
    setForm({ studentName: "", course: "", rating: "", comments: "" });
    setMessage("");
  };

  return (
    <div style={{ backgroundColor: "#f0f2f5", minHeight: "100vh", paddingTop: "40px" }}>
      <Container style={{ maxWidth: 540 }}>

        {/* Header */}
        <div className="text-center mb-4">
          <h3 className="fw-bold">Course Feedback System</h3>
          <p className="text-muted mb-0">Academic Affairs Office</p>
        </div>

        {/* Card */}
        <Card className="shadow-sm border-0 rounded-4 p-3">
          <Card.Body>

            {message && (
              <Alert variant={success ? "success" : "danger"} className="py-2">
                {message}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>

              {/* Student Name */}
              <Form.Group className="mb-3">
                <Form.Label>Student Name</Form.Label>
                <Form.Control
                  type="text"
                  name="studentName"
                  value={form.studentName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                />
              </Form.Group>

              {/* Course */}
              <Form.Group className="mb-3">
                <Form.Label>Course</Form.Label>
                <Form.Select name="course" value={form.course} onChange={handleChange}>
                  <option value=""> Select a course</option>
                  {COURSES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </Form.Select>
              </Form.Group>

              {/* Rating */}
              <Form.Group className="mb-3">
                <Form.Label>Rating (1–5)</Form.Label>
                <div className="d-flex gap-3">
                  {["1", "2", "3", "4", "5"].map((r) => (
                    <Form.Check
                      key={r}
                      type="radio"
                      name="rating"
                      id={`rating-${r}`}
                      value={r}
                      label={r}
                      checked={form.rating === r}
                      onChange={handleChange}
                    />
                  ))}
                </div>
              </Form.Group>

              {/* Comments */}
              <Form.Group className="mb-4">
                <Form.Label>Comments</Form.Label>
                <Form.Control
                  as="textarea"
                  name="comments"
                  value={form.comments}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Enter your comments here"
                />
              </Form.Group>

              {/* Buttons */}
              <div className="d-flex gap-2">
                <Button type="submit" variant="primary" className="w-100">
                  Submit Feedback
                </Button>
                <Button type="button" variant="outline-secondary" className="w-100" onClick={handleClear}>
                  Clear
                </Button>
              </div>

            </Form>
          </Card.Body>
        </Card>

        <p className="text-center text-muted mt-3" style={{ fontSize: 13 }}>
          Your response is confidential.
        </p>

      </Container>
    </div>
  );
}