// Does a story's linking line only repeat a point? One rule for the builder, the draft pages and the takeaway read (24 Dec 2026),
// so a line left off the page is not read as if a student saw it.
// True when nearly all its words of 4 letters or more are in that point. A line that repeats is left off the page, so any word that
// can turn its meaning (a "not", an "only", a "most", a number) must be in the point as well, or the line stays.
const TURNS = /\b(?:not?|nor|none|never|without|only|all|every|always|unless|except|but|although|if|until|before|after|most|many|some|few|rare|rarely|often|usually|may|might|must|should|can|cannot|more|less|first|[a-z]+n['’]t|\d+(?:\.\d+)?)\b/g;
const set = (t, re) => new Set(String(t || '').toLowerCase().match(re) || []);
export const repeats = (line, point) => { const w = [...set(line, /[a-z]{4,}/g)], have = set(point, /[a-z]{4,}/g), turns = set(point, TURNS); return w.length > 2 && w.filter(x => have.has(x)).length / w.length >= 0.8 && [...set(line, TURNS)].every(x => turns.has(x)); };
