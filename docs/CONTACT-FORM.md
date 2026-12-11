# The contact form

- Page: `contact.html` ("Book your free consultation"). Every "Book your free
  consultation" button opens it with `?want=consultation`, which goes into the
  hidden `want` field. `?plan=` records which plan card was tapped.
- Code: `js/lead-form.js`. Settings: `js/config.js` (`SM_CONFIG`).
- Sends to Formspree (`formEndpointMode: "formspree"`). Success shows only after
  a real 2xx answer. Errors and time-outs say so and give the email address.
- Spam trap: hidden `_gotcha` field. A filled trap sends nothing.
- Fields people fill in (Ryan, Dec 11 update): name, business name, phone, email,
  best time to contact (all required) and an optional note. The email is set as
  Formspree's reply-to. Hidden: want,
  plan, source. Consents: the optional SMS box (A2P wording, word
  for word, also quoted on `sms-consent.html`) and the required contact box.
  An unticked SMS box is sent as `sms_consent: no`.
- Where the lead email goes is set in the Formspree account, not in this repo.
- Test locally with `npm run serve`: the form posts to a local mock. Add
  `?qa=error` or `?qa=timeout` to see the failure messages.
- **Never send a test to the live endpoint without Ryan's OK.** Test leads go
  only to rcummins1025@gmail.com.
