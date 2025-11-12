import { motion } from "framer-motion";

export const Contact = () => {
  const handleFormInput = (formData) => {
    const formInput = Object.fromEntries(formData.entries());
    console.log(formInput);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="contactContainer"
    >
      <div className="container">
        <div className="contactInformation">
          <h1>Contact Us</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleFormInput(new FormData(e.target));
            }}
          >
            <input
              type="text"
              name="username"
              placeholder="Enter your name"
              required
              autoComplete="off"
            />
            <input
              type="email"
              name="email"
              placeholder="Enter Your Email"
              required
              autoComplete="off"
            />
            <textarea
              name="message"
              id="textarea"
              placeholder="Enter Message"
              cols={59}
              rows={10}
              required
              autoComplete="off"
            ></textarea>
            <button type="submit" className="send">
              Send
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
};