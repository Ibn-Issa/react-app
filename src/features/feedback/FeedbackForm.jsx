import { useState } from "react";

function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    rating: "",
  });

  const [showModel, setShowModel] = useState(false);

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: false,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {
      name: formData.name.trim() === "",
      email: formData.email.trim() === "",
      message: formData.message.trim() === "",
      rating: formData.rating === "",
    };

    setErrors(newErrors);

    if (Object.values(newErrors).some(Boolean)) return;

    setShowModel(true);
    setFormData({
      name: "",
      email: "",
      message: "",
      rating: "",
    });
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="card p-4 shadow-sm">
          <h5 className="mb-3">Feedback Form</h5>

          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Full Name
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

           <div className="mb-3">
            <label htmlFor="message" className="form-label">
              Message
            </label>
            <textarea
              name="message"
              id="message"
              rows="5"
              className={`form-control ${errors.message ? "is-invalid" : ""}`}
              placeholder="Your feedback"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            {errors.message && (
              <div className="invalid-feedback">Message is required</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="rating" className="form-label">Rating</label>
            <select name="rating" id="rating" className={`form-control ${errors.rating ? "is-invalid" : ""}`} value={formData.rating} onChange={handleChange}>
                <option value="">** Choose rating **</option>
                <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                <option value="4">⭐⭐⭐⭐ Good</option>
                <option value="3">⭐⭐⭐ Average</option>
                <option value="2">⭐⭐ Poor</option>
            </select>

            {errors.rating && (
                <div className="invalid-feedback">Rating is required</div>
            )}
          </div>


          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Submit Feedback
          </button>
        </div>
      </form>

      {showModel &&(
        <div className="modal show fade d-block" tabIndex="-1" role="dialog" style={{backgroundColor: "rgba(0,0,0,.5"}}>
            <div className="modal-dialog modal-dialog-center" role="document">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Thank You!</h5>
                        <button type="button" className="btn-close" onClick={() => setShowModel(false)}></button>
                    </div>

                    <div className="modal-body">
                        <p>Your feedback has been received</p>
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn btn-primary" onClick={()=>setShowModel(false)}>Close</button>
                    </div>
                </div>
            </div>
        </div>
      )}
    </>
  );
}

export default FeedbackForm;
