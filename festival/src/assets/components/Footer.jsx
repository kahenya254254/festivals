import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <section className='contact' id='contact'>
    <div className='contain'>
      <h2>contact us</h2>
      <div className='contact-wrapper'>
        <div className='contact-info'>
          <h3>send us a message</h3>
          <form>
            <div className ='form-group'>
        <label>your name</label>
        <input type="Name" id="Name" placeholder="Name" required />

        <label>Email</label>
        <input type="email" id="email" placeholder="Your Email" required />

        <label>your Feedback</label>
         <input type="your Feedback" id=" your Feedback" placeholder="Your  Feedback" required />
         
            </div>
            <button type="submit" className="btn">Submit</button>
          </form>
        </div>
        <div className='contact-info'>
        <h3>contact information</h3>
         <p>+254 721 879 014</p>
        <p>moonlightevents@gmail.com</p>
         <p>GTc street, Nairobi,country</p>
        </div>
      </div>
    </div>
  </section>
  )
}

export default Footer
