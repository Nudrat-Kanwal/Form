document.getElementById('contactForm').addEventListener('submit', function(event){
  event.preventDefault(); // stops page reload
  const form = document.getElementById('contactForm')
const name = document.getElementById('name').value.trim()
const email = document.getElementById('email').value.trim()
const message = document.getElementById('message').value.trim()
const errorMsg = document.getElementById('error');
const successMsg = document.getElementById('success');
const submitbtn = document.getElementById('submitBtn')

// Clear previous messages
  errorMsg.textContent = '';
  successMsg.textContent = '';
    errorMsg.className = 'message';
    successMsg.className = 'message';
  // Validation
  if (!name || !email || !message) {
    errorMsg.textContent = 'All fields are required.';
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    errorMsg.textContent = 'Please enter a valid email.';
    return;
  }

  // Show loading text
  successMsg.textContent = 'Sending...';

  setTimeout(() => {
    const formData = {
      name : name,
      email : email,
      message : message,
      timestamp:new Date().toISOString()
    };
    localStorage.setItem('contactFormData', JSON.stringify(formData))

    successMsg.textContent = 'Message sent successfully!';
    form.reset();
    submitBtn.disabled = false;
    submitbtn.textContent = 'Send Message'
  }, 1500);
 });
  document.getElementById('resetBtn').addEventListener('click', function(){
    const form = document.getElementById('contactForm')
    const errorMsg = document.getElementById('error')
    const successMsg = document.getElementById('success')
    form.reset();
    errorMsg.textContent = '';
    successMsg.textContent = '';
    errorMsg.className = 'message';
    successMsg.className = 'message';
    localStorage.removeItem('contactFormData');
      // Show reset confirmation
    successMsg.textContent = 'Form has been reset.';
    successMsg.className = 'message success';

 
});
