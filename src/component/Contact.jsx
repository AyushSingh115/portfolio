import React, { useRef } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_r7jr44f",   // EmailJS Service ID
      "template_hcolo0e",  // EmailJS Template ID
      form.current,
      "5W0UgGfVu9r98ifcN"  // EmailJS Public Key
    )
    .then(() => {
        alert("Message sent successfully! ✅");
    }, () => {
        alert("Failed to send message ❌");
    });
  };

  return (
    <div className="space-y-8">
      <p className="text-xl text-gray-300 text-center">
        Let's work together to bring your ideas to life!
      </p>

      <form 
        ref={form} 
        onSubmit={sendEmail} 
        className="grid md:grid-cols-2 gap-8"
      >
        <div className="space-y-4 md:col-span-2">

          {/* Name Input */}
          <input 
            type="text" 
            name="user_name"
            placeholder="Your Name" 
            required
            className="w-full p-4 bg-gray-800 bg-opacity-60 rounded-lg 
                       border border-white border-opacity-20 text-white 
                       placeholder-gray-400 focus:outline-none focus:border-blue-400"
          />

          {/* Email Input */}
          <input 
            type="email" 
            name="user_email"
            placeholder="Your Email" 
            required
            className="w-full p-4 bg-gray-800 bg-opacity-60 rounded-lg 
                       border border-white border-opacity-20 text-white 
                       placeholder-gray-400 focus:outline-none focus:border-blue-400"
          />

          {/* Message Input */}
          <textarea 
            name="message"
            placeholder="Your Message" 
            rows="4"
            required
            className="w-full p-4 bg-gray-800 bg-opacity-60 rounded-lg 
                       border border-white border-opacity-20 text-white 
                       placeholder-gray-400 focus:outline-none 
                       focus:border-blue-400 resize-none"
          />

          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full py-4 bg-blue-500 text-white 
                       rounded-lg font-semibold shadow-lg
                       hover:bg-blue-600 focus:outline-none 
                       focus:ring-2 focus:ring-blue-400 
                       transition-all duration-300"
          >
            Send Message
          </button>

        </div>
      </form>
    </div>
  );
};

export default Contact;

