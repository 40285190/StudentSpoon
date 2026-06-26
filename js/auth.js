
function validatePassword(password) {

  const rules = [
    { test: /.{8,}/, message: 'Your password must have at least 8 characters' },
    { test: /[a-z]/, message: 'Your password must have at least 1 lowercase letter' },
    { test: /[A-Z]/, message: 'Your password must have at least 1 uppercase letter' },
    { test: /[0-9]/, message: 'Your password must have at least 1 number' },
    { test: /[^a-zA-Z0-9]/, message: 'Your password must have at least 1 symbol' },
  ];

  return rules.filter(rule => !rule.test.test(password));

}


function register() {

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const password_confirmation = document.getElementById('password_confirmation').value;
  const error = document.getElementById('error');

  if (!username || !password) {
    error.textContent = 'You have incomplete fields';
    return;
  }

  const users = JSON.parse(localStorage.getItem('users') || '{}');

  if (users[username]) {
    error.textContent = 'Username already taken.';
    return;
  }

  const errors = validatePassword(password);

  if (errors.length > 0) {
    error.innerHTML = errors.map(e => `<span>${e.message}</span>`).join('<br/>');
    return;
  }

  if (password !== password_confirmation) {
    error.textContent = 'Your passwords do not match';
    return;
  }

  users[username] = password;
  localStorage.setItem('users', JSON.stringify(users));
  window.location.href = './index.html';

}

function login() {

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const error = document.getElementById('error');

  if (!username || !password) {
    error.textContent = 'You have incomplete fields';
    return;
  }

  const users = JSON.parse(localStorage.getItem('users') || '{}');

  if (!users[username] || users[username] !== password) {
    error.textContent = 'Incorrect combination';
    return;
  }

  localStorage.setItem('currentUser', username);
  window.location.href = 'index.html';

}
