# The contact form

- Page: `contact.html` ("Book a free call"). Every "Get your free Google check",
  "Book a free call" and "Start now" button opens it with `?want=` set, so the
  right option is already picked. `?plan=` records which tier card was tapped.
- Code: `js/lead-form.js`. Settings: `js/config.js` (`SM_CONFIG`).
- Sends to Formspree (`formEndpointMode: "formspree"`). Success shows only after
  a real 2xx answer. Errors and time-outs say so and give the email address.
- Spam trap: hidden `_gotcha` field. A filled trap sends nothing.
- Fields: want, name, business name, phone, email, trade, town, best time
  (optional), plan, source. Consents: the optional SMS box (A2P wording, word
  for word, also quoted on `sms-consent.html`) and the required contact box.
  An unticked SMS box is sent as `sms_consent: no`.
- Where the lead email goes is set in the Formspree account, not in this repo.
- Test locally with `npm run serve`: the form posts to a local mock. Add
  `?qa=error` or `?qa=timeout` to see the failure messages.
- **Never send a test to the live endpoint without Ryan's OK.** Test leads go
  only to rcummins1025@gmail.com.
