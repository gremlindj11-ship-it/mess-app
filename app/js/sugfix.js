// Mess · sugfix.js · "Suggest a fix": one small button on every piece of Mess's content, so anyone who spots
// something wrong (a student, or a reviewer Sofia has asked to look) can say so in a tap. Sofia, 14 Dec.
// It is only a link to hello@messmed.co.uk carrying the topic and a tag for the exact item ("Topic: ...\nClaim ID: ...");
// mailpanel.js turns any such link into the "Message Sofia" form, which posts to /api/contact and emails her. No account,
// and nothing is sent but the message, the optional reply address, the topic and the tag. With the form down it is still
// a plain email link. It says nothing about who has or has not checked the item.
// Tags: story.<step number> · q.<question id> · card.<card id> · osce.<station id> · sum.<kind of sum>.
const SUG_ICO = '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 14.5V2M3 2.5h8.5l-2 3 2 3H3" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>';
const sugTag = (t) => String(t == null ? '' : t).replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'item';
function sugBtn(topic, tag, what) {
  const tp = String(topic || 'Mess').replace(/\s+/g, ' ').trim().slice(0, 120), id = sugTag(tag);
  return `<a class="sugfix" href="mailto:hello@messmed.co.uk?subject=${encodeURIComponent('Mess: a fix for ' + id)}&body=${encodeURIComponent('Topic: ' + tp + '\nClaim ID: ' + id)}" aria-label="Suggest a fix for this ${esc(what || 'item')}" title="Suggest a fix">${SUG_ICO}</a>`;
}
