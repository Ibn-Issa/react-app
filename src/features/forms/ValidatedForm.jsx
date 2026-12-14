import { useState } from "react";

function ValidatedForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const [errors, setErrors] = useState({
    name: false,
    email: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: value.trim() === "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {
      name: formData.name.trim() === "",
      email: formData.email.trim() === "",
    };

    setErrors(newErrors);

    if (newErrors.name || newErrors.email) return;

    alert(`Name: ${formData.name}\n Email: ${formData.email}`);
    setFormData({
      name: "",
      email: "",
    });
    setErrors({
      name: false,
      email: false,
    });
  };

  const isFormInvalid =
    formData.name.trim() === "" || formData.email.trim() === "";

  return (
    <form onSubmit={handleSubmit}>
      <div className="card p-4 shadow-sm">
        <h5 className="mb-3">Realtime Form Validation</h5>

        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Your Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            placeholder="Ibn Issa"
            value={formData.name}
            onChange={handleChange}
            required
          />
          {errors.name && (
            <div className="invalid-feedback">Name is required</div>
          )}
          ;
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email Address
          </label>
          <div className="input-group">
            <div className="input-group-text">@</div>
            <input
              type="email"
              name="email"
              id="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              placeholder="yourname@gmail.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
            {errors.email && (
              <div className="invalid-feedback">Email is required</div>
            )}
            ;
          </div>
        </div>
        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={isFormInvalid}
        >
          Submit
        </button>
      </div>
    </form>
  );
}

export default ValidatedForm;
