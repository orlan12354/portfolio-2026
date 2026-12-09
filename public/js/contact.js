/**
 * Automated EmailJS Contact Workflow
 * Isolated, modular contact form handler for DEVTECH portfolio.
 */
(function (global) {
  'use strict';

  var EMAILJS_SDK_URL =
    'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';

  var EMAILJS_CONFIG = Object.freeze({
    publicKey: 'fCw4YrhY6HtMl6-8z',
    serviceId: 'service_l14zfoj',
    templateId: 'template_l57snig',
  });

  var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var sdkInitialized = false;
  var sdkLoadPromise = null;
  var domListenerBound = false;
  var isSubmitting = false;

  /**
   * Initialize the EmailJS SDK safely once.
   */
  function initEmailJS() {
    if (sdkInitialized) {
      return true;
    }

    if (global.emailjs && typeof global.emailjs.init === 'function') {
      global.emailjs.init({
        publicKey: EMAILJS_CONFIG.publicKey,
        limitRate: {
          id: 'devtech-contact-form',
          throttle: 4000,
        },
      });
      sdkInitialized = true;
      return true;
    }

    return false;
  }

  /**
   * Ensure the EmailJS browser SDK is loaded and initialized.
   */
  function ensureEmailJSReady() {
    if (initEmailJS()) {
      return Promise.resolve(global.emailjs);
    }

    if (sdkLoadPromise) {
      return sdkLoadPromise;
    }

    sdkLoadPromise = new Promise(function (resolve, reject) {
      if (typeof document === 'undefined') {
        reject(new Error('Document context is unavailable for EmailJS.'));
        return;
      }

      var existingScript = document.querySelector(
        'script[src="' + EMAILJS_SDK_URL + '"]',
      );

      if (existingScript) {
        existingScript.addEventListener(
          'load',
          function () {
            if (initEmailJS()) {
              resolve(global.emailjs);
            } else {
              reject(new Error('EmailJS SDK failed to initialize.'));
            }
          },
          { once: true },
        );
        existingScript.addEventListener(
          'error',
          function () {
            sdkLoadPromise = null;
            reject(new Error('Failed to load EmailJS SDK.'));
          },
          { once: true },
        );
        return;
      }

      var script = document.createElement('script');
      script.src = EMAILJS_SDK_URL;
      script.async = true;
      script.onload = function () {
        if (initEmailJS()) {
          resolve(global.emailjs);
        } else {
          sdkLoadPromise = null;
          reject(new Error('EmailJS SDK failed to initialize.'));
        }
      };
      script.onerror = function () {
        sdkLoadPromise = null;
        reject(new Error('Unable to load the EmailJS delivery service.'));
      };
      document.head.appendChild(script);
    });

    return sdkLoadPromise;
  }

  /**
   * Validate and sanitize contact form fields.
   */
  function validateContactForm(values) {
    var safeValues = values || {};
    var name = String(safeValues.name || '').trim();
    var email = String(safeValues.email || '').trim();
    var subject = String(safeValues.subject || '').trim();
    var message = String(safeValues.message || '').trim();

    var errors = {};

    if (!name) {
      errors.name = 'Please enter your full name.';
    }
    if (!email) {
      errors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!subject) {
      errors.subject = 'Please add a brief subject.';
    }
    if (!message) {
      errors.message = 'Please write a message before sending.';
    } else if (message.length < 10) {
      errors.message = 'Message should be at least 10 characters.';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors: errors,
      sanitized: {
        name: name,
        email: email,
        subject: subject,
        message: message,
      },
    };
  }

  /**
   * Send contact inquiry via EmailJS with Reply-To and template field mapping.
   */
  function sendContactEmail(values) {
    if (isSubmitting) {
      return Promise.reject(
        new Error('A message is already being sent. Please wait a moment.'),
      );
    }

    var validation = validateContactForm(values);
    if (!validation.isValid) {
      var validationError = new Error(
        'Please complete all required fields with valid information.',
      );
      validationError.validationErrors = validation.errors;
      return Promise.reject(validationError);
    }

    isSubmitting = true;

    return ensureEmailJSReady()
      .then(function (emailjsClient) {
        var templateParams = {
          name: validation.sanitized.name,
          email: validation.sanitized.email,
          reply_to: validation.sanitized.email,
          from_name: validation.sanitized.name,
          from_email: validation.sanitized.email,
          subject: validation.sanitized.subject,
          message: validation.sanitized.message,
        };

        return emailjsClient.send(
          EMAILJS_CONFIG.serviceId,
          EMAILJS_CONFIG.templateId,
          templateParams,
          { publicKey: EMAILJS_CONFIG.publicKey },
        );
      })
      .then(function (response) {
        isSubmitting = false;
        return {
          ok: true,
          status: response && response.status ? response.status : 200,
          text: response && response.text ? response.text : 'OK',
        };
      })
      .catch(function (error) {
        isSubmitting = false;
        var readableMessage =
          (error && (error.text || error.message)) ||
          'Unable to send your message right now. Please try again.';
        var deliveryError = new Error(readableMessage);
        deliveryError.cause = error;
        throw deliveryError;
      });
  }

  /**
   * Scoped fallback handler for standalone HTML forms not managed by React.
   */
  function bindStandaloneFormDelegation() {
    if (domListenerBound || typeof document === 'undefined') {
      return;
    }
    domListenerBound = true;

    document.addEventListener('submit', function (event) {
      var form = event.target;
      if (
        !form ||
        form.id !== 'contact-form' ||
        form.getAttribute('data-react-managed') === 'true'
      ) {
        return;
      }

      event.preventDefault();

      var submitBtn = form.querySelector('button[type="submit"]');
      var statusBox = document.getElementById('contact-status-banner');
      var formData = new FormData(form);

      var payload = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message'),
      };

      if (submitBtn) {
        submitBtn.disabled = true;
      }
      if (statusBox) {
        statusBox.textContent = 'Sending your message...';
      }

      sendContactEmail(payload)
        .then(function () {
          form.reset();
          if (statusBox) {
            statusBox.textContent =
              'Your message has been delivered successfully.';
          }
        })
        .catch(function (err) {
          if (statusBox) {
            statusBox.textContent =
              err.message || 'Failed to send message. Please try again.';
          }
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
          }
        });
    });
  }

  function bootstrap() {
    initEmailJS();
    bindStandaloneFormDelegation();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
    } else {
      bootstrap();
    }
  }

  global.DevtechContact = Object.freeze({
    init: initEmailJS,
    validate: validateContactForm,
    sendEmail: sendContactEmail,
    getConfig: function () {
      return {
        serviceId: EMAILJS_CONFIG.serviceId,
        templateId: EMAILJS_CONFIG.templateId,
      };
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
