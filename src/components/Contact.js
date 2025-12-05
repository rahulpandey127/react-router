import { Form, useNavigate } from "react-router-dom";

const Contact = () => {
  const navigate = useNavigate();
  return (
    <div className="contact">
      Contact{" "}
      <div
        style={{
          fontSize: "32px",
          background: "yellow",
          color: "black",
          padding: "15px 150px",
          width: "500px",
          margin: "auto",
          marginTop: "20px",
        }}
      >
        Welcome to Contact Page
      </div>
      <Form>
        <section className="contact-form">
          <div className="user form">
            <label htmlFor="uname">Name</label>
            <input
              type="text"
              id="uname"
              required
              name="username"
              placeholder="Enter User Name"
              autoComplete="on"
            />
          </div>
          <div className="email form">
            <label htmlFor="email">Email</label>
            <input
              type="text"
              id="email"
              required
              name="email"
              placeholder="abc@gmail.com"
              autoComplete="on"
            />
          </div>
          <div className="phone form">
            <label htmlFor="phone">Phone</label>
            <input type="number" placeholder="+91-9988998899" required />
          </div>
          <div className="msg form">
            <label htmlFor="message">Message</label>
            <textarea
              name="message"
              id="message"
              cols="30"
              rows="10"
              placeholder="Enter Your Message"
            ></textarea>
          </div>
          <div className="button">
            <button type="submit" className="btn1 btn">
              Submit
            </button>
            <button type="submit" className="btn2 btn">
              Reset
            </button>
          </div>
        </section>
      </Form>
      <div>
        <button
          onClick={() => {
            navigate(-1);
          }}
          style={{
            background: "black",
            color: "white",
            padding: "10px 20px",
            marginTop: "20px",
            borderRadius: "10px",
          }}
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default Contact;
