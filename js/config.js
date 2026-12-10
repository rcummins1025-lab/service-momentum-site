/* Service Momentum site settings. The ONE place to change them.
 *
 * formEndpoint: where the "Book a free call" form posts.
 *   ""         -> the form sends nothing and tells the visitor to email us.
 *   "https://" -> the form POSTs here and shows the real result.
 * formEndpointMode: "formspree" (FormData) or "json".
 * tier1CheckoutUrl: the Stripe payment link for Tier 1 ($49 a month).
 *   ""         -> "Start now" opens the form with Tier 1 picked (safe default).
 *   Set it only after Ryan OKs the live Stripe link. It must start with
 *   https://buy.stripe.com/ or the site ignores it.
 * Never put a secret key here. Everything in this file is public.
 */
window.SM_CONFIG = {
  productName: "Service Momentum",
  email: "hello@servicemomentumsystems.com",
  formEndpoint: "https://formspree.io/f/xqpklkny",
  formEndpointMode: "formspree",
  tier1CheckoutUrl: ""
};
