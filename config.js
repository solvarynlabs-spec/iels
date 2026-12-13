/* =========================================================
   Linguora — RÉGLAGES (à modifier par Solvarynlabs)
   ========================================================= */
const PREMIUM_CONFIG = {
  // Prix affiché sur la page Premium
  price: 3000,
  currency: "DA",
  priceNote: "per month",

  // Compte marchand SofizPay : ton adresse PUBLIQUE (commence par G). Elle peut être publiée sans risque.
  // Ne mets JAMAIS ici une clé secrète (qui commence par S).
  sofizpayAccount: "GCBOEMS52WXFD2IC2YUJVQI74TTP3RBETE74TM6ZHGQL3R4B43RMMMKI",
  // Adresse SofizPay qui crée le paiement par carte CIB / Edahabia (d'après le kit officiel sofizpay-sdk-js).
  sofizpayEndpoint: "https://www.sofizpay.com/make-cib-transaction/",

  // (Optionnel) lien de paiement créé à la main dans ton espace SofizPay, utilisé seulement si le compte est vide.
  sofizpayLink: "",

  // Contact pour envoyer le reçu et les corrections (laisse vide si tu ne veux pas l afficher).
  // WhatsApp : numéro au format international sans + ni espaces, ex. "213XXXXXXXXX"
  whatsapp: "",
  // E-mail du professeur ou de Solvarynlabs
  email: "",

  // Empreintes SHA-256 des codes d activation (les codes eux-mêmes sont dans premium-codes-PRIVE.txt, jamais publié).
  codeHashes: []
};

/* =========================================================
   OFFRES (page de paiement après la création du compte)
   rank : 1 = test de niveau seulement, 2 = préparation de son niveau, 3 = préparation + professeur
   Change les prix ici. Les codes d'activation de chaque offre sont dans codes-PRIVES-ielts.txt
   (jamais publié) ; ici il n'y a que leurs empreintes SHA-256.
   Les codes Premium existants (codeHashes ci-dessus) activent l'offre « Prep + Teacher ».
   ========================================================= */
const PLANS = [
  { id: "level", rank: 1, name: "Diagnostic", price: 1500, tagline: "Know your IELTS and TOEFL level",
    features: ["IELTS placement test and 5 full timed tests", "TOEFL iBT: 2 full practice tests (2026 format)", "Your band for each skill", "Instant Writing analysis"],
    codeHashes: [] },
  { id: "prep", rank: 2, name: "Full preparation", price: 2500, tagline: "Find your level, then train every day", best: true,
    features: ["Everything in Diagnostic", "Full course at your level: 72 corrected exercises", "The four skills, grammar and vocabulary", "Study book for your level", "Dashboard and weekly study plan"],
    codeHashes: [] },
  { id: "premium", rank: 3, name: "Premium + Expert", price: 3000, tagline: "The full course with expert correctors",
    features: ["Everything in Full preparation", "Writing essays corrected by an expert", "Speaking recordings assessed by an expert", "Personal advice and messages with your corrector"],
    codeHashes: [] }
];

/* =========================================================
   MODE TEST DU PROPRIÉTAIRE (Solvarynlabs)
   Page secrète : #/owner. Avec le bon code PIN, tout est débloqué sur CET appareil
   (test, cours, TOEFL, professeur) sans payer. Le PIN n'est pas ici :
   seulement son empreinte SHA-256.
   ========================================================= */
const OWNER_PIN_HASH = "852929f230c61f736c1e60871b869cb130206db5f7333da3f65eba4e145d85c6";

/* =========================================================
   SERVEUR (Supabase) — comptes élève / professeur / admin, codes, cours, corrections
   La clé « publishable » est publique : elle peut être publiée sans risque.
   ========================================================= */
const SUPABASE_URL = "https://iubrwhwiogriaupvuzml.supabase.co";
const SUPABASE_KEY = "sb_publishable_ZmPt54AB6KkzKH32fcxiLQ_ybeG7L7R";

/* Abonnement des professeurs (codes TEACH-XXXX-XXXX) */
const TEACHER_PLANS = [
  { months: 1, name: "1 month", price: 3000, note: "Try it" },
  { months: 3, name: "3 months", price: 8000, note: "Most chosen", best: true },
  { months: 12, name: "12 months", price: 28000, note: "Best value" }
];
const TEACHER_FEATURES = ["Your teacher profile", "Correct Premium students' Writing and Speaking", "See each student's level, band and progress", "Message the students you correct", "Teacher dashboard with all your corrections"];

/* =========================================================
   COMPTES ÉLÈVES (Google Cloud — « Se connecter avec Google »)
   ID client OAuth créé dans console.cloud.google.com > API et services > Identifiants.
   Il est public : on peut le publier sans risque.
   Ne mets JAMAIS ici le « code secret du client » (GOCSPX-…).
   Origines JavaScript autorisées : https://solvarynlabs-spec.github.io et http://localhost:8080
   ========================================================= */
const GOOGLE_CLIENT_ID = "244682237571-eoe9ni7aobshloth5c1ss3kdlvnphtat.apps.googleusercontent.com";
