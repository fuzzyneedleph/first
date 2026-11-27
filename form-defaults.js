// The waiver's statements: built-in defaults, shared by index.html (waiver) and admin.html (form editor).
// Admins can revise these from the admin page; the saved version lives in Supabase (table form_config)
// and replaces these defaults on the waiver. These are used if nothing has been saved, or it can't load.
//
// Each statement: { id, section:'health'|'policy', tag, text, btn?, alert?, entry?, answer? }
//   section  health = client may skip it; policy = client must agree
//   tag      small heading shown above it (statements with the same tag are counted "1 of 3")
//   btn      agree-button label (defaults to the answer, e.g. "I agree")
//   alert    show it as a highlighted warning
//   entry    Google Form question id, so the answer also lands in the studio's responses sheet
//   answer   the value sent to that Google Form question
(() => {
  const S = (section, tag, entry, answer, text, extra = {}) => ({ id: entry, section, tag, entry, answer, text, ...extra });
  const defaults = [
    S('health', 'Health check','1677888980','I agree','I am over 18 years old (or have parental/guardian consent).'),
    S('health', 'Health check','122527771','I agree','I am not pregnant or nursing.'),
    S('health', 'Health check','453711526','I agree','I do not have any skin conditions, allergies, or infections that may affect healing.'),
    S('health', 'Health check','723034940','I agree','I confirm that I do not have any condition that may impact healing or pose a risk during the tattooing process.'),
    S('health', 'Health check','1147406160','I agree','I am not under the influence of drugs or alcohol.'),
    S('health', 'Health check','1822185018','I agree','I understand the risks of tattooing and have informed the artist of any relevant health conditions.'),
    S('policy', 'Consent','424032492','I Agree','I understand that getting a tattoo is a permanent decision.'),
    S('policy', 'Consent','1780043871','I Agree','I acknowledge that tattoo ink may fade over time and require touch-ups.'),
    S('policy', 'Consent','1598973539','I Agree','I understand the risks involved, including possible allergic reactions, infections, and scarring.'),
    S('policy', 'Consent','1121663184','I Agree','I confirm that I have reviewed and approved the tattoo design and placement.'),
    S('policy', 'Consent','657739107','I Agree','I agree to follow all aftercare instructions provided by the artist.'),
    S('policy', 'Consent','855794373','I Agree','I release Fuzzy Needle and its staff from any liability related to my tattoo.'),
    S('policy', 'Consent','593161036','I Agree','I understand that the artist will perform the tattoo to the best of their ability but cannot guarantee perfect results due to the nature of skin and healing.'),
    S('policy', 'Consent','1952077999','I Agree','I understand that certain tattoo pigments, particularly red ink and colors that contain red pigment (including but not limited to pink, orange, purple, and some browns), may cause allergic or hypersensitivity reactions.'),
    S('policy', 'Cat alert','1820306129','I Confirm','This tattoo studio is located in a private residence where cats live. Clients who have cat allergies, asthma, or sensitivities to pet dander should NOT book an appointment. By signing this form, I confirm that I do not have any allergy or medical condition related to cats or pet dander that could put me at risk.', {alert:true, btn:'No cat allergies here'}),
    S('policy', 'Rescheduling','1643252834','I acknowledge','Rescheduling requests must be made at least 5 days prior to the appointment and are subject to the artist’s availability.', {btn:'Got it'}),
    S('policy', 'Rescheduling','343721774','I acknowledge','Exceptions may be made only for unavoidable circumstances (e.g., typhoons, emergencies).', {btn:'Got it'}),
    S('policy', 'Rescheduling','1952714187','I acknowledge','Cancellations and downpayments are non-refundable.', {btn:'Got it'}),
  ];

  const LIMITS = { count: 60, tag: 60, text: 1500, btn: 40 };
  const str = (v, max) => typeof v === 'string' ? v.trim().slice(0, max) : '';

  // Cleans up a saved list. Returns null if it isn't usable, so callers fall back to the defaults.
  function normalize(list) {
    if (!Array.isArray(list)) return null;
    const seen = new Set();
    const out = [];
    for (const raw of list.slice(0, LIMITS.count)) {
      if (!raw || typeof raw !== 'object') continue;
      const text = str(raw.text, LIMITS.text), tag = str(raw.tag, LIMITS.tag);
      let id = str(raw.id, 40);
      if (!text || !tag) continue;
      if (!id || seen.has(id)) id = 'n' + Math.random().toString(36).slice(2, 10);
      seen.add(id);
      const s = { id, section: raw.section === 'health' ? 'health' : 'policy', tag, text };
      const btn = str(raw.btn, LIMITS.btn); if (btn) s.btn = btn;
      if (raw.alert === true) s.alert = true;
      const entry = str(raw.entry, 20); if (/^\d+$/.test(entry)) { s.entry = entry; s.answer = str(raw.answer, 60) || 'I agree'; }
      out.push(s);
    }
    return out.length ? out : null;
  }

  window.FUZZY_FORM = {
    defaults: () => defaults.map(s => ({ ...s })),
    normalize,
    LIMITS,
  };
})();
