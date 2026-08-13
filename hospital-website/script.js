// Navbar and footer are the same on every page, so instead of
// copy-pasting them into each HTML file, they are stored here once
// and injected into every page when it loads.

const navHTML = `
<nav class="navbar">
  <div class="logo">WUB Hospital</div>
  <ul class="nav-links">
    <li><a href="index.html">Home</a></li>

    <li class="dropdown">
      <a href="services.html">Departments ▾</a>
      <ul class="dropdown-menu">
        <li><a href="car.html">Dermatology</a></li>
        <li><a href="cardio.html">Cardiology</a></li>
        <li><a href="ortho.html">Orthopedics</a></li>
        <li><a href="Neurology.html">Neurology</a></li>
        <li><a href="Pediatrics.html">Pediatrics</a></li>
        <li><a href="Gynecology & Obstetrics.html">Gynecology & Obstetrics</a></li>
      </ul>
    </li>

    <li class="dropdown">
      <a href="services.html">Doctors ▾</a>
      <ul class="dropdown-menu doctors-menu">
        <li class="sub-dropdown">
          <a href="cardio.html">Cardiology <span>›</span></a>
          <ul class="sub-dropdown-menu">
            <li><a href="cardioinfo.html">Dr.Shourov Ahmed Shuvo</a></li>
            <li><a href="michael-brown.html">Dr. Michael Brown</a></li>
            <li><a href="david-wilson.html">Dr. David Wilson</a></li>
          </ul>
        </li>
        <li class="sub-dropdown">
          <a href="car.html">Dermatology <span>›</span></a>
          <ul class="sub-dropdown-menu">
            <li><a href="dermainfo.html">Dr. Jannatul Fardous Arpa</a></li>
            <li><a href="sophia-brown.html">Dr. Sophia Brown</a></li>
            <li><a href="james-lee.html">Dr. James Lee</a></li>
          </ul>
        </li>
        <li class="sub-dropdown">
          <a href="ortho.html">Orthopedics <span>›</span></a>
          <ul class="sub-dropdown-menu">
            <li><a href="doctorinfo.html">Dr.Radim Rahman</a></li>
            <li><a href="robert-smith.html">Dr. Robert Smith</a></li>
            <li><a href="daniel-wilson.html">Dr. Daniel Wilson</a></li>
          </ul>
        </li>
        <li class="sub-dropdown">
          <a href="#">Neurology <span>›</span></a>
          <ul class="sub-dropdown-menu">
            <li><a href="olivia-thomas.html">Dr. Olivia Thomas</a></li>
            <li><a href="james-anderson.html">Dr. James Anderson</a></li>
          </ul>
        </li>
        <li class="sub-dropdown">
          <a href="#">Pediatrics <span>›</span></a>
          <ul class="sub-dropdown-menu">
            <li><a href="emma-wilson.html">Dr. Emma Wilson</a></li>
            <li><a href="noah-brown.html">Dr. Noah Brown</a></li>
          </ul>
        </li>
        <li class="sub-dropdown">
          <a href="#">Gynecology & Obstetrics <span>›</span></a>
          <ul class="sub-dropdown-menu">
            <li><a href="olivia-johnson.html">Dr. Olivia Johnson</a></li>
            <li><a href="sarah-wilson.html">Dr. Sarah Wilson</a></li>
          </ul>
        </li>
      </ul>
    </li>

    <li><a href="appoinment.html">Appointment</a></li>
    <li><a href="contact.html">Contact</a></li>
  </ul>
</nav>
`;

const footerHTML = `
<div class="footer-container">
  <div class="footer-column">
    <h3>MediCare Hospital</h3>
    <p>Providing quality healthcare with experienced doctors, modern facilities, and compassionate patient care.</p>
  </div>

  <div class="footer-column">
    <h3>Quick Links</h3>
    <ul>
      <li><a href="index.html">Home</a></li>
      <li><a href="services.html">Departments</a></li>
      <li><a href="appoinment.html">Appointment</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
  </div>

  <div class="footer-column">
    <h3>Contact</h3>
    <p>📍 MediCare Hospital</p>
    <p>House 3/A, Road 4, Dhanmondi, Dhaka 1205</p>
    <p>📍 <a href="https://maps.google.com/?q=World+University+of+Bangladesh+Dhanmondi" target="_blank">View on Google Maps</a></p>
    <p>📞 +880 1234-567890</p>
    <p>✉️ info@mediCarehospital.com</p>
  </div>
</div>

<div class="footer-bottom">
  <p>© 2026 MediCare. All Rights Reserved.</p>
</div>
`;

document.getElementById('site-header').innerHTML = navHTML;
document.getElementById('site-footer').innerHTML = footerHTML;
