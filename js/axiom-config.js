/* =====================================================================
   AXIOM — owner settings. Edit this file, then redeploy.
   Everything here is shown to visitors, so never put a password or a
   secret key in it. (Database keys go in Vercel's Environment Variables —
   see SETUP-DATABASE.md.)
   ===================================================================== */
window.AXIOM_CONFIG = {
  /* The card students transfer money to. Leave cardNumber empty and the
     checkout says that card payments are not open yet. */
  payment: {
    cardNumber: "4413 5976 0884 9897",
    cardHolder: "",          // the name printed on the card, e.g. "ABDUGAFFAROV M."
    bank: "Visa",            // optional, e.g. "Uzcard · Kapitalbank"
    contact: ""              // optional: where to ask about a payment, e.g. "@axiom_support on Telegram"
  },
  /* The account that opens the admin workspace in the browser-only mode.
     With the database, admins are the accounts whose role is 'admin'. */
  adminUsername: "admin_axiom"
};
