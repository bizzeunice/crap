import React from "react";

function ConForm() {
  return (
    <div className="conform">
      <form action="https://formspree.io/f/mblpepbd" method="POST">
        <div className="formc">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" placeholder="Name" />
        </div>
        <div className="formc">
          <label htmlFor="email">Email</label>
          <input type="text" id="email" name="email" placeholder="Email" />
        </div>
        <div className="formc">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" placeholder="Your Message"></textarea>
        </div>
        <div className="formc">
          <button type="submit" >Send Message</button>
        </div>
      </form>
    </div>
  );
}

export default ConForm;
