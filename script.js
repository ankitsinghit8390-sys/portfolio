document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const form = this;
  const successBanner = document.getElementById('formSuccess');
  const submitBtn = form.querySelector('.submit-btn');
  
  submitBtn.textContent = "Sending... ⏳";
  submitBtn.disabled = true;

  const serviceID = 'service_rmvhajh'; 
  const templateID = 'template_ttdy96e'; 

  emailjs.sendForm(serviceID, templateID, form)
    .then(function() {
      successBanner.style.display = "block";
      form.reset();
      submitBtn.textContent = "Send Message ⚡";
      submitBtn.disabled = false;
      
      setTimeout(function() {
        successBanner.style.display = "none";
      }, 4000);
    }, function(error) {
      alert("Oops! Something went wrong. Please try again.");
      submitBtn.textContent = "Send Message ⚡";
      submitBtn.disabled = false;
    });
});
