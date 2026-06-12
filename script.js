const form = document.getElementById('ticketForm');
const ticket = document.getElementById('ticket');
const avatarInput = document.getElementById('avatar');
const uploadArea = document.getElementById('uploadArea');

uploadArea.addEventListener('click', () => avatarInput.click());

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const github = document.getElementById('github').value.trim();

  let errors = [];

  if (!avatarInput.files || avatarInput.files.length === 0) {
    errors.push("Please upload your avatar image.");
  }
  if (!name) errors.push("Please enter your full name.");
  if (!email) errors.push("Please enter your email address.");
  if (!github) errors.push("Please enter your GitHub username.");

  if (errors.length > 0) {
    alert(errors.join("\n"));
    return;
  }

  // Generate Ticket
  document.getElementById('ticketName').textContent = name;
  document.getElementById('ticketEmail').textContent = email;
  document.getElementById('ticketGitHub').textContent = github.startsWith('@') ? github : '@' + github;
  

  ticket.style.display = 'block';
  form.style.display = 'none';
});