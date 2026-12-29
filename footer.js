(function () {
  if (document.querySelector(".mytoolsphere-footer")) return;

  const style = document.createElement("style");
  style.textContent = `
    .mytoolsphere-footer {
      background: #102a56;
      color: white;
      padding: 28px 15px;
      text-align: center;
      margin-top: 35px;
      font-family: Arial, sans-serif;
    }
    .mytoolsphere-footer a {
      color: white;
      text-decoration: none;
      margin: 8px;
      display: inline-block;
    }
    .mytoolsphere-footer a:hover {
      text-decoration: underline;
    }
  `;
  document.head.appendChild(style);

  const footer = document.createElement("footer");
  footer.className = "mytoolsphere-footer";
  footer.innerHTML = `
    <p>MyToolSphere - Free Online Tools for Everyone</p>
    <nav>
      <a href="/">Home</a>
      <a href="/about.html">About Us</a>
      <a href="/privacy-policy.html">Privacy Policy</a>
      <a href="/terms.html">Terms & Conditions</a>
      <a href="/contact.html">Contact Us</a>
    </nav>
    <p>Contact: hello@mytoolsphere.com</p>
    <p>© ${new Date().getFullYear()} MyToolSphere. All rights reserved.</p>
  `;
  document.body.appendChild(footer);
})();
