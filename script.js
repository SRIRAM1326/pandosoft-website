/* ==========================================================================
   Pandosoft India Private Limited — Enterprise Website Client (v2)
   ========================================================================== */

(function () {
  'use strict';

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ── Reading Progress Bar & Header Scroll Elevation ── */
  const progressBar = $('#progressBar');
  const siteHeader = $('#siteHeader');

  function onScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      progressBar.style.width = Math.min(100, Math.max(0, pct)) + '%';
    }
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 12);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Mobile Navigation Drawer ── */
  const navToggle = $('#navToggle');
  const mobileDrawer = $('#mobileDrawer');

  function setDrawerOpen(open) {
    if (!navToggle || !mobileDrawer) return;
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    if (open) {
      mobileDrawer.hidden = false;
      requestAnimationFrame(function () {
        mobileDrawer.classList.add('is-open');
      });
      document.body.style.overflow = 'hidden';
    } else {
      mobileDrawer.classList.remove('is-open');
      document.body.style.overflow = '';
      setTimeout(function () {
        if (!mobileDrawer.classList.contains('is-open')) {
          mobileDrawer.hidden = true;
        }
      }, 260);
    }
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', function () {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.addEventListener('click', function (e) {
      if (e.target === mobileDrawer) {
        setDrawerOpen(false);
      }
    });

    $$('a', mobileDrawer).forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
        navToggle.focus();
      }
    });
  }

  /* ── Back to Top Button ── */
  const backToTop = $('#backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Interactive iOS Hero Workspace Segmented Tabs ── */
  const iosTabBtns = $$('[data-ios-tab]');
  const iosPanels = $$('[data-ios-panel]');
  if (iosTabBtns.length > 0 && iosPanels.length > 0) {
    iosTabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.getAttribute('data-ios-tab');
        iosTabBtns.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        iosPanels.forEach(function (panel) {
          panel.classList.toggle('is-active', panel.getAttribute('data-ios-panel') === target);
        });
      });
    });
  }

  /* ── Interactive iOS Core Services Filter ── */
  const serviceFilterBtns = $$('[data-service-filter]');
  const servicesGrid = $('#servicesGrid');
  if (serviceFilterBtns.length > 0 && servicesGrid) {
    const serviceCards = $$('.card[data-category]', servicesGrid);
    serviceFilterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-service-filter');
        serviceFilterBtns.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        serviceCards.forEach(function (card) {
          const match = filter === 'all' || card.getAttribute('data-category') === filter;
          card.classList.toggle('is-hidden', !match);
          if (match) {
            card.classList.add('is-visible');
          }
        });
      });
    });
  }

  /* ── Liquid Glass Clear Specular Glint on Hover ── */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const glassCards = $$('.card, .intro-pillar-card, .solution-card, .step-card');
    glassCards.forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      });
    });
  }

  /* ── Restrained Scroll Reveal ── */
  const revealEls = $$('.reveal');
  if (revealEls.length > 0) {
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
      );
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }
  }

  /* ── Contact Form Validation, Anti-Spam & Confirmation ── */
  const enquiryForm = $('#enquiryForm');
  if (enquiryForm) {
    const formLoadedAtInput = $('#formLoadedAt');
    const loadedTimestamp = Date.now();
    if (formLoadedAtInput) {
      formLoadedAtInput.value = String(loadedTimestamp);
    }

    const serviceSelect = $('#serviceRequired');
    if (serviceSelect && window.URLSearchParams) {
      const params = new URLSearchParams(window.location.search);
      const preselected = params.get('service');
      if (preselected) {
        const match = Array.from(serviceSelect.options).find(function (opt) {
          return opt.value.toLowerCase() === preselected.toLowerCase();
        });
        if (match) {
          serviceSelect.value = match.value;
        }
      }
    }

    const fields = {
      fullName: { el: $('#fullName'), err: $('#errFullName') },
      businessEmail: { el: $('#businessEmail'), err: $('#errBusinessEmail') },
      companyName: { el: $('#companyName'), err: $('#errCompanyName') },
      contactNumber: { el: $('#contactNumber'), err: $('#errContactNumber') },
      serviceRequired: { el: $('#serviceRequired'), err: $('#errServiceRequired') },
      requirementDesc: { el: $('#requirementDesc'), err: $('#errRequirementDesc') },
      spamCheck: { el: $('#spamCheck'), err: $('#errSpamCheck') },
      privacyConsent: { el: $('#privacyConsent'), err: $('#errPrivacyConsent') }
    };

    const spamCheckLabel = $('#spamCheckLabel');
    let expectedSum = 7;

    function refreshSpamChallenge() {
      const a = Math.floor(Math.random() * 6) + 2;
      const b = Math.floor(Math.random() * 6) + 2;
      expectedSum = a + b;
      if (spamCheckLabel) {
        spamCheckLabel.innerHTML = 'Security Verification: What is ' + a + ' + ' + b + '? <span class="req">*</span>';
      }
    }
    refreshSpamChallenge();

    const honeypot = $('#websiteUrl');
    const formStatus = $('#formStatus');
    const submitBtn = $('#submitBtn');
    let lastSubmittedAt = 0;

    function setFieldError(key, msg) {
      const f = fields[key];
      if (!f) return;
      if (f.err) f.err.textContent = msg || '';
      if (f.el && f.el.type !== 'checkbox') {
        f.el.classList.toggle('is-invalid', Boolean(msg));
      }
    }

    function clearAllErrors() {
      Object.keys(fields).forEach(function (key) {
        setFieldError(key, '');
      });
      if (formStatus) {
        formStatus.className = 'form-status';
        formStatus.textContent = '';
      }
    }

    Object.keys(fields).forEach(function (key) {
      const el = fields[key].el;
      if (!el) return;
      const evt = el.tagName === 'SELECT' || el.type === 'checkbox' ? 'change' : 'input';
      el.addEventListener(evt, function () {
        setFieldError(key, '');
      });
    });

    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    }

    function isValidPhone(phone) {
      const digits = phone.replace(/[^\d]/g, '');
      return digits.length >= 7 && digits.length <= 15;
    }

    enquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearAllErrors();

      if (honeypot && honeypot.value.trim() !== '') {
        return;
      }

      // Spam check 2: Reject instantaneous automated submissions (< 1.5s)
      if (Date.now() - loadedTimestamp < 1500) {
        if (formStatus) {
          formStatus.className = 'form-status form-status--error is-visible';
          formStatus.textContent = 'Please take a moment to review your enquiry details before submitting.';
        }
        return;
      }

      // Spam check 3: Rate limit rapid duplicate submissions (15s cooldown)
      if (lastSubmittedAt && Date.now() - lastSubmittedAt < 15000) {
        if (formStatus) {
          formStatus.className = 'form-status form-status--error is-visible';
          formStatus.textContent = 'Your enquiry was just received. Please wait a few seconds before submitting another request.';
        }
        return;
      }

      let valid = true;
      let firstInvalid = null;

      function fail(key, msg) {
        setFieldError(key, msg);
        if (!firstInvalid && fields[key] && fields[key].el) {
          firstInvalid = fields[key].el;
        }
        valid = false;
      }

      const fullName = fields.fullName.el ? fields.fullName.el.value.trim() : '';
      const businessEmail = fields.businessEmail.el ? fields.businessEmail.el.value.trim() : '';
      const companyName = fields.companyName.el ? fields.companyName.el.value.trim() : '';
      const contactNumber = fields.contactNumber.el ? fields.contactNumber.el.value.trim() : '';
      const serviceRequired = fields.serviceRequired.el ? fields.serviceRequired.el.value.trim() : '';
      const requirementDesc = fields.requirementDesc.el ? fields.requirementDesc.el.value.trim() : '';
      const spamAnswer = fields.spamCheck.el ? fields.spamCheck.el.value.trim() : '';
      const privacyConsent = fields.privacyConsent.el ? fields.privacyConsent.el.checked : false;

      if (fullName.length < 2) fail('fullName', 'Please enter your full name.');
      if (!businessEmail || !isValidEmail(businessEmail)) fail('businessEmail', 'Please enter a valid business email address.');
      if (companyName.length < 2) fail('companyName', 'Please enter your company name.');
      if (!contactNumber || !isValidPhone(contactNumber)) fail('contactNumber', 'Please enter a valid contact number.');
      if (!serviceRequired) fail('serviceRequired', 'Please select a service.');
      if (requirementDesc.length < 10) fail('requirementDesc', 'Please provide a brief description of your requirement (at least 10 characters).');
      if (Number(spamAnswer) !== expectedSum) fail('spamCheck', 'Please enter the correct verification sum.');
      if (!privacyConsent) fail('privacyConsent', 'Please confirm your privacy consent to proceed.');

      if (!valid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
      }

      const payload = {
        name: fullName,
        email: businessEmail,
        'Company Name': companyName,
        'Contact Number': contactNumber,
        'Service Required': serviceRequired,
        'Requirement Description': requirementDesc,
        'Privacy Consent': 'Confirmed',
        _subject: 'New Website Enquiry — ' + serviceRequired + ' (' + companyName + ')',
        _template: 'table',
        _captcha: 'false',
        _honey: ''
      };

      const endpoint = (enquiryForm.getAttribute('data-endpoint') || '').trim();

      function finishSuccess() {
        lastSubmittedAt = Date.now();
        if (formStatus) {
          formStatus.className = 'form-status form-status--success is-visible';
          formStatus.textContent =
            'Thank you for contacting Pandosoft. Our team has received your enquiry and will get in touch with you.';
        }
        enquiryForm.reset();
        refreshSpamChallenge();
        if (formLoadedAtInput) {
          formLoadedAtInput.value = String(Date.now());
        }
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML =
            'Submit Enquiry <svg class="arrow-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
        }
      }

      function finishError(customMessage) {
        if (formStatus) {
          formStatus.className = 'form-status form-status--error is-visible';
          formStatus.textContent =
            customMessage ||
            'We could not submit your enquiry right now. Please try again or email admin@pandosoftindia.com directly.';
        }
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML =
            'Submit Enquiry <svg class="arrow-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
        }
      }

      if (endpoint) {
        const formData = new FormData();
        Object.keys(payload).forEach(function (key) {
          formData.append(key, payload[key]);
        });

        fetch(endpoint, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: formData
        })
          .then(function (res) {
            return res.json().catch(function () { return {}; }).then(function (data) {
              return { ok: res.ok, status: res.status, data: data };
            });
          })
          .then(function (result) {
            const data = result.data || {};
            if (result.ok && (data.success === 'true' || data.success === true)) {
              finishSuccess();
            } else if (data.message && /activat/i.test(data.message)) {
              if (formStatus) {
                formStatus.className = 'form-status form-status--success is-visible';
                formStatus.textContent =
                  'One-time activation email sent to admin@pandosoftindia.com. Please click "Activate Form" in that email, then submit again.';
              }
              if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML =
                  'Submit Enquiry <svg class="arrow-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
              }
            } else {
              finishError(data.message || null);
            }
          })
          .catch(function () {
            finishError();
          });
      } else {
        setTimeout(finishSuccess, 350);
      }
    });
  }
})();
