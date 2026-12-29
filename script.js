/* ============================================================
   MANOR TALES — interactions
   Vanilla JS, no dependencies.
   ============================================================ */
(function () {
  'use strict';

  var doc = document;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  var yearEl = doc.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Header state on scroll ---------- */
  var header = doc.getElementById('site-header');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile navigation ---------- */
  var toggle = doc.getElementById('nav-toggle');
  var nav = doc.getElementById('primary-nav');

  function setNav(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('open', open);
    doc.body.style.overflow = open ? 'hidden' : '';
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setNav(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setNav(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && nav.classList.contains('open')) setNav(false);
    });
  }

  /* ---------- Active nav link ---------- */
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll('.nav-link'));
  function hashOf(link) {
    var href = link.getAttribute('href') || '';
    var i = href.indexOf('#');
    return i === -1 ? '' : href.slice(i);
  }
  var sections = navLinks
    .map(function (link) {
      var id = hashOf(link);
      return id && id.length > 1 ? doc.querySelector(id) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = '#' + entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle('active', hashOf(link) === id);
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Toast ---------- */
  var toast = doc.getElementById('toast');
  var toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('show');
    }, 3200);
  }

  /* ---------- Download links ----------
     APK downloads point straight at the GitHub Releases page.
     No interception: the browser navigates normally. */

  /* ---------- TALES MANOR phone demo ---------- */
  var phoneText = doc.querySelector('.phone-text');
  var phoneHint = doc.getElementById('phone-hint');
  var choices = Array.prototype.slice.call(doc.querySelectorAll('.phone-choice'));

  var outcomes = {
    left: {
      text: 'The corridor narrows. At its end, a door you have seen before — and a voice on the other side that knows your name.',
      hint: 'You chose the corridor. The house approves.'
    },
    door: {
      text: 'The door opens onto a room that should not fit inside the house. A single chair is turned toward you. It is still warm.',
      hint: 'You chose the door. Something has been waiting.'
    },
    stay: {
      text: 'You stand still. The tapping stops. In the silence that follows, you hear a second set of footsteps — matching your own.',
      hint: 'You chose to listen. Now it knows you are here.'
    }
  };

  choices.forEach(function (button) {
    button.addEventListener('click', function () {
      var key = button.getAttribute('data-choice');
      var outcome = outcomes[key];
      if (!outcome) return;
      choices.forEach(function (b) { b.classList.remove('selected'); });
      button.classList.add('selected');
      if (phoneText) phoneText.textContent = outcome.text;
      if (phoneHint) {
        phoneHint.textContent = outcome.hint;
        phoneHint.classList.add('lit');
      }
    });
  });

  /* ---------- Contact form (mailto handoff, no backend) ---------- */
  var form = doc.getElementById('contact-form');
  var formError = doc.getElementById('form-error');
  var formNote = doc.getElementById('form-note');
  var CONTACT_EMAIL = 'admin@ameliongtalesmanor.web.id';

  function setError(message) {
    if (!formError) return;
    if (message) {
      formError.textContent = message;
      formError.hidden = false;
    } else {
      formError.hidden = true;
      formError.textContent = '';
    }
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      setError('');
      if (formNote) formNote.textContent = '';

      var name = form.elements.name;
      var email = form.elements.email;
      var subject = form.elements.subject;
      var message = form.elements.message;

      [name, email, message].forEach(function (field) {
        field.classList.remove('invalid');
      });

      var missing = [];
      if (!name.value.trim()) { missing.push('your name'); name.classList.add('invalid'); }
      if (!email.value.trim()) { missing.push('your email'); email.classList.add('invalid'); }
      if (!message.value.trim()) { missing.push('a message'); message.classList.add('invalid'); }

      if (missing.length) {
        var list = missing.length > 1
          ? missing.slice(0, -1).join(', ') + ' and ' + missing[missing.length - 1]
          : missing[0];
        setError('Please add ' + list + ' before sending.');
        var firstInvalid = form.querySelector('.invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        email.classList.add('invalid');
        setError('That email address does not look quite right.');
        email.focus();
        return;
      }

      var body = [
        'Name: ' + name.value.trim(),
        'Email: ' + email.value.trim(),
        '',
        message.value.trim()
      ].join('\n');

      var mailto = 'mailto:' + CONTACT_EMAIL +
        '?subject=' + encodeURIComponent(subject.value) +
        '&body=' + encodeURIComponent(body);

      window.location.href = mailto;
      if (formNote) {
        formNote.textContent = 'Your email app should now be open with the message ready to send.';
      }
    });
  }

  /* ---------- Copy email address ---------- */
  var copyBtn = doc.getElementById('copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var address = copyBtn.getAttribute('data-email') || CONTACT_EMAIL;

      function fallbackCopy() {
        var temp = doc.createElement('textarea');
        temp.value = address;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        doc.body.appendChild(temp);
        temp.select();
        var ok = false;
        try { ok = doc.execCommand('copy'); } catch (err) { ok = false; }
        doc.body.removeChild(temp);
        showToast(ok ? 'Email address copied.' : 'Copy failed — the address is ' + address);
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(address).then(function () {
          showToast('Email address copied.');
        }).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    });
  }
})();
