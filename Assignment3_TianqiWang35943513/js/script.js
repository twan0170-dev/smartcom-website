document.addEventListener('DOMContentLoaded', function () {
  const nav = document.getElementById('cs-navigation');
  if (!nav) return;

  const toggle = nav.querySelector('.cs-toggle');
  if (!toggle) return;

  toggle.addEventListener('click', function () {
    nav.classList.toggle('cs-active');
    document.body.classList.toggle('cs-open');
  });
});
