// Concept Showcase: fills the numbers in the text and draws the interactive parts.
// Data: SITE_DATA (code/06_showcase_data.py), STM_DATA (code/07_stm_topics.R), QUIZ (data/quiz.js).

const comma = d3.format(",");
const tooltip = document.getElementById("tooltip");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const colors = { model: "var(--blue)", meta: "var(--orange)", random: "var(--gray)", you: "var(--orange)",
                 more: "var(--red)", less: "var(--blue)", same: "var(--gray)" };

// ---------- numbers used in the text: every <span data-fill="name"> gets facts[name] ----------

const kinds = Object.fromEntries(SITE_DATA.kinds.map(k => [k.kind, k]));
const groups = Object.fromEntries(SITE_DATA.wipe_groups.map(g => [g.group, g]));
const roles = Object.fromEntries(SITE_DATA.roles.map(r => [r.group, r]));
const gains = SITE_DATA.gains;
const at5 = gains.reviewed.indexOf(5);
const topic = name => STM_DATA.topics.find(t => t.name === name);
const ratio = name => topic(name).ratio.toFixed(2);
const months = Object.fromEntries(SITE_DATA.monthly.map(d => [d.month, d]));

const facts = {
  posts: comma(SITE_DATA.summary.posts),
  accounts: comma(SITE_DATA.summary.accounts),
  deleted: comma(SITE_DATA.summary.deleted),
  onlinePct: (100 - 100 * SITE_DATA.summary.deleted / SITE_DATA.summary.posts).toFixed(1),
  wipeAccounts: comma(kinds["Account wipe"].accounts),
  wipe90: comma(SITE_DATA.account_shares.over_90),
  wipeShare: Math.round(kinds["Account wipe"].share_of_deleted),
  correctionShare: Math.round(kinds["Correction"].share_of_deleted),
  selectivePosts: comma(kinds["Selective deletion"].deleted_posts),
  selectivePct: (100 * kinds["Selective deletion"].deleted_posts / SITE_DATA.summary.posts).toFixed(1),
  cand2024Wiped: comma(groups.cand2024.wiped),
  cand2024Accounts: comma(groups.cand2024.accounts),
  sittingAccounts: comma(groups.sitting.accounts),
  sittingOnline: roles.sitting.online_share.toFixed(1),
  sittingSingle: roles.sitting.single_rate.toFixed(1),
  cand2026Single: roles.cand2026.single_rate.toFixed(1),
  simPosts: comma(SITE_DATA.similarity.posts),
  top5: Math.round(gains.score_text[at5]),
  top5Times: Math.round(gains.score_text[at5] / 5),
  top5Meta: Math.round(gains.score_meta[at5]),
  testAccounts: comma(gains.test_accounts),
  testPosts: comma(gains.test_posts),
  testDeleted: comma(gains.test_deleted),
  pairN: comma(SITE_DATA.pairs.deleted_posts),
  pairText: Math.round(SITE_DATA.pairs.score_text),
  pairMeta: Math.round(SITE_DATA.pairs.score_meta),
  townHalls: ratio("Town halls and live events"),
  rCasual: ratio("Casual remarks"),
  rEndorse: ratio("Endorsements and party"),
  rAbortion: ratio("Rights, abortion and the courts"),
  rIsrael: ratio("Israel, Gaza and Ukraine"),
  rTrump: ratio("Trump, Biden and Harris"),
  rBorder: ratio("Border and immigration"),
  rMedia: ratio("Media appearances and investigations"),
  rPrices: ratio("Prices and inflation"),
  rVeterans: ratio("Veterans and commemorations"),
  rHoliday: ratio("Holiday and religious greetings"),
  novRate: months["2024-11"].rate.toFixed(1),
  novAccounts: comma(months["2024-11"].accounts),
  junDeleted: comma(months["2026-06"].deleted),
  junTop: comma(months["2026-06"].top_account),
  stmK: STM_DATA.k,
  stmShown: STM_DATA.topics.length,
  stmHidden: STM_DATA.k - STM_DATA.topics.length,
  matchedDeleted: comma(SITE_DATA.matched.deleted),
  matchedKept: comma(SITE_DATA.matched.kept),
  matchedAccounts: comma(SITE_DATA.matched.accounts),
};
for (const span of document.querySelectorAll("[data-fill]")) span.textContent = facts[span.dataset.fill];

// ---------- shared helpers ----------

// lines: [{text, strong, muted, key}], key = color of a short line drawn before the text
function showTooltip(event, lines) {
  tooltip.replaceChildren();
  for (const line of lines) {
    const row = document.createElement("div");
    row.className = "row";
    if (line.key) {
      const key = document.createElement("span");
      key.className = "linekey";
      key.style.background = line.key;
      row.append(key);
    }
    const text = document.createElement(line.strong ? "strong" : "span");
    text.textContent = line.text;
    if (line.muted) text.className = "muted";
    row.append(text);
    tooltip.append(row);
  }
  tooltip.hidden = false;
  // keyboard focus has no pointer position, so place the tooltip above the focused element
  const box = event.clientX === undefined || event.type === "focus" ? event.target.getBoundingClientRect() : null;
  const x = box ? box.left + box.width / 2 : event.clientX;
  const y = box ? box.top : event.clientY;
  tooltip.style.left = Math.max(8, Math.min(x + 14, window.innerWidth - tooltip.offsetWidth - 8)) + "px";
  tooltip.style.top = (y - tooltip.offsetHeight - 14 < 8 ? y + 14 : y - tooltip.offsetHeight - 14) + "px";
}

function hideTooltip() {
  tooltip.hidden = true;
}

function hoverTip(element, lines) {
  element.addEventListener("pointermove", e => showTooltip(e, lines));
  element.addEventListener("focus", e => showTooltip(e, lines));
  element.addEventListener("pointerleave", hideTooltip);
  element.addEventListener("blur", hideTooltip);
}

function legend(id, items, keyClass) {
  const list = document.getElementById(id);
  list.replaceChildren();
  for (const [color, label] of items) {
    const item = document.createElement("li");
    const key = document.createElement("span");
    key.className = keyClass;
    key.style.background = color;
    item.append(key, label);
    list.append(item);
  }
}

function fillTable(id, header, rows) {
  const table = document.getElementById(id);
  table.replaceChildren();
  const head = table.insertRow();
  header.forEach((h, i) => {
    const th = document.createElement("th");
    th.textContent = h;
    if (i > 0) th.className = "num";
    head.append(th);
  });
  for (const row of rows) {
    const tr = table.insertRow();
    row.forEach((value, i) => {
      const td = tr.insertCell();
      td.textContent = value;
      if (i > 0) td.className = "num";
    });
  }
}

const interval = d => `${d.ratio.toFixed(2)} (${d.low.toFixed(2)} to ${d.high.toFixed(2)})`;

// ---------- overview page: all posts, kinds of deletion and account wipes by role ----------

// a bar split into parts: [{name, count, label, color, detail}]; the legend repeats each part's share
function segmentBar(barId, legendId, parts) {
  const bar = document.getElementById(barId);
  for (const p of parts) {
    const part = document.createElement("div");
    part.className = "segment";
    part.style.background = p.color;
    part.style.flex = `${p.count} 1 0`;
    part.tabIndex = 0;
    const what = [p.name, p.detail].filter(Boolean).join(", ");
    part.setAttribute("aria-label", `${what}: ${comma(p.count)} posts, ${p.label}`);
    const label = document.createElement("span");
    label.textContent = p.label;
    part.append(label);
    hoverTip(part, [{ text: `${comma(p.count)} posts (${p.label})`, strong: true }, { text: what, muted: true }]);
    bar.append(part);
  }
  legend(legendId, parts.map(p => [p.color, `${p.name} (${p.label})`]), "swatch");
}

function drawKinds() {
  const total = SITE_DATA.summary.posts, deleted = SITE_DATA.summary.deleted;
  segmentBar("status-bar", "status-legend", [
    { name: "Still online", count: total - deleted, label: `${facts.onlinePct}%`, color: "var(--gray)" },
    { name: "Deleted by the author", count: deleted, label: `${(100 * deleted / total).toFixed(1)}%`,
      color: "var(--red)" },
  ]);
  const names = { "Account wipe": "Account wipes", "Selective deletion": "Deleted one at a time",
                  "Correction": "Corrections" };
  const fills = ["var(--blue)", "var(--orange)", "var(--green)"];
  segmentBar("kinds-bar", "kinds-legend", SITE_DATA.kinds.map((k, i) => ({
    name: names[k.kind], count: k.deleted_posts, label: `${Math.round(k.share_of_deleted)}%`, color: fills[i],
    detail: `${comma(k.accounts)} accounts` })));
  fitKindLabels();
}

// a label that does not fit inside its segment is hidden; the tooltip and legend still carry it
function fitKindLabels() {
  for (const part of document.querySelectorAll(".segment")) {
    const label = part.querySelector("span");
    label.style.visibility = "visible";
    if (label.offsetWidth + 16 > part.clientWidth) label.style.visibility = "hidden";
  }
}

// one row of a horizontal bar list: label, bar, value and a muted count (width in % of the track)
function barRow(label, width, value, count, color) {
  const row = document.createElement("div");
  row.className = "bar-row";
  row.innerHTML = '<span class="bar-label"></span>' +
                  '<span class="bar-track"><span class="bar"></span><span class="bar-value"></span>' +
                  '<span class="bar-count"></span></span>';
  row.querySelector(".bar-label").textContent = label;
  row.querySelector(".bar").style.width = `${width}%`;
  if (color) row.querySelector(".bar").style.background = color;
  row.querySelector(".bar-value").textContent = value;
  row.querySelector(".bar-count").textContent = count;
  return row;
}

function drawWipeGroups() {
  const host = document.getElementById("wipe-bars");
  const largest = d3.max(SITE_DATA.wipe_groups, d => d.share);
  for (const d of SITE_DATA.wipe_groups) {
    // 70% of the track at most, so the value fits after the longest bar
    const row = barRow(d.name, 70 * d.share / largest, `${d.share.toFixed(1)}%`,
                       `${comma(d.wiped)} of ${comma(d.accounts)}`);
    row.tabIndex = 0;
    row.setAttribute("aria-label", `${d.name}: ${d.share}%, ${d.wiped} of ${comma(d.accounts)} accounts`);
    hoverTip(row, [{ text: `${d.share.toFixed(1)}% deleted more than half of their posts`, strong: true },
                   { text: `${comma(d.wiped)} of ${comma(d.accounts)} accounts`, muted: true }, { text: d.name }]);
    host.append(row);
  }
}

// ---------- overview: deletions found by checking 5% of posts (the slider page at its starting value) ----------

function drawFound() {
  const rows = gainSeries.slice().reverse().map(s => ({ ...s, share: found(s.key, at5) }));
  const largest = d3.max(rows, r => r.share);
  document.getElementById("found-bars").replaceChildren(...rows.map(r =>
    barRow(r.name, 70 * r.share / largest, `${Math.round(r.share)}%`,
           `${comma(Math.round(r.share * gains.test_deleted / 100))} of ${comma(gains.test_deleted)}`, r.color)));
}

// ---------- overview, methods: deleted posts by similarity to the same account's later posts ----------

function drawSimilarity() {
  const host = document.getElementById("similarity-chart");
  const sim = SITE_DATA.similarity;
  const bins = sim.counts.map((count, i) => ({ count, from: i * sim.bin_width, to: (i + 1) * sim.bin_width }));
  const isCorrection = d => d.from > sim.threshold - 0.001;
  const range = d => `${d.from.toFixed(1)} to ${d.to.toFixed(1)}`;
  const width = Math.max(host.clientWidth, 280);
  const narrow = width < 560;
  const height = Math.round(Math.max(220, Math.min(280, width * 0.4)));
  const m = { top: 30, right: 16, bottom: 44, left: 52 };
  const x = d3.scaleLinear([0, 1], [m.left, width - m.right]);
  const y = d3.scaleLinear([0, d3.max(sim.counts)], [height - m.bottom, m.top]).nice();

  const svg = d3.create("svg").attr("viewBox", [0, 0, width, height]).attr("role", "img")
    .attr("aria-label", "Deleted posts by similarity to the same account's posts in the next 24 hours");
  svg.append("g").attr("class", "grid").selectAll("line").data(y.ticks(5).filter(t => t > 0)).join("line")
    .attr("x1", m.left).attr("x2", width - m.right).attr("y1", y).attr("y2", y);
  svg.append("g").selectAll("text").data(y.ticks(5)).join("text")
    .attr("x", m.left - 8).attr("y", y).attr("dy", "0.32em").attr("text-anchor", "end").text(comma);
  svg.append("g").selectAll("text").data(d3.range(0, 1.01, 0.2)).join("text")
    .attr("x", x).attr("y", height - m.bottom + 18).attr("text-anchor", "middle").text(d => d.toFixed(1));
  svg.append("text").attr("x", (m.left + width - m.right) / 2).attr("y", height - 6).attr("text-anchor", "middle")
    .text(narrow ? "Similarity to the most similar later post" :
                   "Cosine similarity to the most similar later post (1 = same words)");
  svg.append("text").attr("x", m.left - 44).attr("y", 12).text("Deleted posts");

  svg.append("g").selectAll("rect").data(bins).join("rect")
    .attr("x", d => x(d.from) + 1).attr("width", d => x(d.to) - x(d.from) - 2)
    .attr("y", d => y(d.count)).attr("height", d => y(0) - y(d.count))
    .style("fill", d => (isCorrection(d) ? "var(--green)" : "var(--gray)")).attr("tabindex", 0)
    .attr("aria-label", d => `Similarity ${range(d)}: ${comma(d.count)} deleted posts`)
    .on("pointermove focus", (event, d) => showTooltip(event, [
      { text: `${comma(d.count)} deleted posts`, strong: true }, { text: `Similarity ${range(d)}`, muted: true },
      { text: isCorrection(d) ? "Counted as corrections" : "Not counted as corrections", muted: true }]))
    .on("pointerleave blur", hideTooltip);
  // the two largest bars carry their counts, set toward the middle of the chart; the table has the rest
  svg.append("text").attr("x", x(bins[0].from) + 2).attr("y", y(bins[0].count) - 6).text(comma(bins[0].count));
  svg.append("text").attr("x", x(1) - 2).attr("y", y(bins[9].count) - 6).attr("text-anchor", "end")
    .text(comma(bins[9].count));
  svg.append("line").attr("class", "axis-line")
    .attr("x1", m.left).attr("x2", width - m.right).attr("y1", y(0)).attr("y2", y(0));
  svg.append("line").attr("class", "marker").style("stroke-dasharray", "3 3")
    .attr("x1", x(sim.threshold)).attr("x2", x(sim.threshold)).attr("y1", y(0)).attr("y2", m.top);

  host.replaceChildren(svg.node());
  const corrections = d3.sum(bins.filter(isCorrection), d => d.count);
  legend("similarity-legend", [["var(--green)", `Corrections: similarity of ${sim.threshold} or more (${comma(corrections)} posts)`],
    ["var(--gray)", "Other deleted posts"]], "swatch");
  fillTable("similarity-table", ["Similarity", "Deleted posts"], bins.map(d => [range(d), comma(d.count)]));
}

// ---------- overview: share of posts deleted one at a time, by month posted ----------

const monthName = d3.utcFormat("%b %Y");

function drawMonthly() {
  const host = document.getElementById("monthly-chart");
  const data = SITE_DATA.monthly.map(d => ({ ...d, date: new Date(`${d.month}-01T00:00:00Z`) }));
  const width = Math.max(host.clientWidth, 280);
  const narrow = width < 560;
  const height = Math.round(Math.max(240, Math.min(320, width * 0.5)));
  const m = { top: 34, right: 16, bottom: 44, left: 44 };
  const x = d3.scaleUtc(d3.extent(data, d => d.date), [m.left, width - m.right]);
  const y = d3.scaleLinear([0, 1.5], [height - m.bottom, m.top]);
  const at = month => data.find(d => d.month === month);

  const svg = d3.create("svg").attr("viewBox", [0, 0, width, height]).attr("role", "img")
    .attr("aria-label", "Share of posts later deleted one at a time, by month posted");
  svg.append("g").attr("class", "grid").selectAll("line").data([0.5, 1, 1.5]).join("line")
    .attr("x1", m.left).attr("x2", width - m.right).attr("y1", y).attr("y2", y);
  svg.append("line").attr("class", "axis-line")
    .attr("x1", m.left).attr("x2", width - m.right).attr("y1", y(0)).attr("y2", y(0));
  svg.append("g").selectAll("text").data([0, 0.5, 1, 1.5]).join("text")
    .attr("x", m.left - 8).attr("y", y).attr("dy", "0.32em").attr("text-anchor", "end").text(d => `${d}%`);
  svg.append("g").selectAll("text").data(x.ticks(d3.utcMonth.every(narrow ? 12 : 6))).join("text")
    .attr("x", x).attr("y", height - m.bottom + 18).attr("text-anchor", "middle").text(monthName);
  svg.append("text").attr("x", (m.left + width - m.right) / 2).attr("y", height - 6)
    .attr("text-anchor", "middle").text("Month the post was published");
  svg.append("text").attr("x", m.left - 36).attr("y", 12).text("Share of posts later deleted one at a time");

  // from January 2025 only the 2026 roster is collected (sitting members and 2026 candidates)
  const split = x(new Date("2025-01-01T00:00:00Z"));
  svg.append("line").attr("class", "marker").style("stroke-dasharray", "3 3").style("opacity", 0.6)
    .attr("x1", split).attr("x2", split).attr("y1", y(0)).attr("y2", m.top);
  svg.append("text").attr("class", "chart-note").attr("x", split + 6).attr("y", m.top + 10)
    .text(narrow ? "2025 on: 2026 roster only" : "From 2025: sitting members and 2026 candidates only");

  svg.append("path").attr("d", d3.line().x(d => x(d.date)).y(d => y(d.rate))(data))
    .style("fill", "none").style("stroke", "var(--orange)").style("stroke-width", 2).style("stroke-linejoin", "round");

  // label the election month and the month driven by one account
  for (const [month, text, anchor] of [["2024-11", "Election month", "end"], ["2026-06", "Mostly one account", "end"]]) {
    const d = at(month);
    svg.append("circle").attr("cx", x(d.date)).attr("cy", y(d.rate)).attr("r", 4)
      .style("fill", "var(--orange)").style("stroke", "#fff").style("stroke-width", 2);
    svg.append("text").attr("class", "chart-note").attr("x", x(d.date) - 8).attr("y", y(d.rate) - 8)
      .attr("text-anchor", anchor).text(text);
  }

  // crosshair and tooltip for every month
  const hover = svg.append("line").attr("class", "marker").attr("y1", y(0)).attr("y2", m.top)
    .attr("visibility", "hidden");
  svg.append("rect").attr("x", m.left).attr("y", m.top).attr("width", width - m.left - m.right)
    .attr("height", height - m.top - m.bottom).style("fill", "transparent")
    .on("pointermove", event => {
      const when = x.invert(d3.pointer(event)[0]);
      const d = d3.least(data, d => Math.abs(d.date - when));
      hover.attr("x1", x(d.date)).attr("x2", x(d.date)).attr("visibility", "visible");
      showTooltip(event, [{ text: monthName(d.date), muted: true },
        { text: `${d.rate.toFixed(2)}% of ${comma(d.posts)} posts later deleted`, strong: true },
        { text: `${comma(d.deleted)} deleted posts from ${comma(d.accounts)} accounts, ` +
                `at most ${comma(d.top_account)} from one account`, muted: true }]);
    })
    .on("pointerleave", () => { hover.attr("visibility", "hidden"); hideTooltip(); });

  host.replaceChildren(svg.node());
  fillTable("monthly-table", ["Month", "Posts", "Deleted", "Share (%)", "Accounts", "Most from one"], data.map(d => [monthName(d.date), comma(d.posts), comma(d.deleted),
    d.rate.toFixed(2), comma(d.accounts), comma(d.top_account)]));
}

// ---------- quiz page ----------

function setupQuiz() {
  let i = 0, you = 0, model = 0;
  const cards = { a: document.getElementById("post-a"), b: document.getElementById("post-b") };
  const verdict = document.getElementById("verdict");
  const next = document.getElementById("quiz-next");

  function render() {
    const pair = QUIZ[i];
    document.getElementById("quiz-progress").textContent = `Pair ${i + 1} of ${QUIZ.length}`;
    for (const side of ["a", "b"]) {
      const card = cards[side];
      card.disabled = false;
      card.className = "post";
      card.querySelector(".text").textContent = pair[side];
      card.querySelector(".extra").replaceChildren();
    }
    verdict.textContent = "";
    next.hidden = true;
  }

  function choose(side) {
    const pair = QUIZ[i];
    const modelSide = pair.riskA > pair.riskB ? "a" : "b";
    const youRight = side === pair.deleted;
    const modelRight = modelSide === pair.deleted;
    you += youRight;
    model += modelRight;

    for (const s of ["a", "b"]) {
      const card = cards[s];
      const risk = s === "a" ? pair.riskA : pair.riskB;
      card.disabled = true;
      card.classList.add(s === pair.deleted ? "is-deleted" : "is-kept");
      const extra = card.querySelector(".extra");
      extra.innerHTML = '<span class="badge"></span> <span class="badge pick"></span>' +
                        '<div class="risk"></div><div class="meter"><span></span></div>';
      const badge = extra.querySelector(".badge");
      badge.classList.add(s === pair.deleted ? "deleted" : "kept");
      badge.textContent = s === pair.deleted ? "✕ Deleted" : "Still online";
      extra.querySelector(".pick").textContent = [s === side ? "your pick" : "", s === modelSide ? "model's pick" : ""]
        .filter(Boolean).join(", ");
      extra.querySelector(".risk").textContent = `Model risk: higher than ${risk}% of posts`;
      extra.querySelector(".meter span").style.width = `${risk}%`;
    }

    verdict.replaceChildren();
    const mark = document.createElement("span");
    mark.className = youRight ? "right" : "wrong";
    mark.textContent = youRight ? "✓ Correct. " : "✕ Wrong. ";
    verdict.append(mark, modelRight ? "The model also rated the deleted post riskier." :
                                      "The model rated the other post riskier.");
    document.getElementById("score-you").textContent = you;
    document.getElementById("score-model").textContent = model;
    next.textContent = i + 1 < QUIZ.length ? "Next pair" : "See results";
    next.hidden = false;
    next.focus();
  }

  // your score next to the model's on the same pairs, the model on all held-out pairs, and a coin flip
  function finish() {
    document.getElementById("quiz-play").hidden = true;
    document.getElementById("quiz-end").hidden = false;
    const n = QUIZ.length;
    const rows = [
      ["You, these 10 pairs", 100 * you / n, `${you} of ${n}`, colors.you],
      ["Model, these 10 pairs", 100 * model / n, `${model} of ${n}`, colors.model],
      [`Model, ${facts.pairN} pairs from new accounts`, SITE_DATA.pairs.score_text, "", colors.model],
      ["Coin flip", 50, "", colors.random],
    ];
    const host = document.getElementById("quiz-bars");
    host.replaceChildren(...rows.map(([label, share, count, color]) =>
      barRow(label, 0.7 * share, `${Math.round(share)}%`, count, color)));
  }

  for (const side of ["a", "b"]) cards[side].addEventListener("click", () => choose(side));
  next.addEventListener("click", () => {
    i += 1;
    if (i < QUIZ.length) render(); else finish();
  });
  document.getElementById("quiz-restart").addEventListener("click", () => {
    i = 0; you = 0; model = 0;
    document.getElementById("score-you").textContent = 0;
    document.getElementById("score-model").textContent = 0;
    document.getElementById("quiz-end").hidden = true;
    document.getElementById("quiz-play").hidden = false;
    render();
  });
  render();
}

// ---------- archive page: review-capacity slider ----------

const MAX_REVIEW = 50;   // the slider and the chart stop at half of all posts
const gainSeries = [
  { key: "score_text", name: "Model with the post's words", color: colors.model },
  { key: "score_meta", name: "Model without the words", color: colors.meta },
  { key: "random", name: "Random checks", color: colors.random },
];
let gainsChart = null;

function found(key, i) {
  return key === "random" ? gains.reviewed[i] : gains[key][i];
}

function setupArchivist() {
  fillTable("gains-table", ["Posts checked", ...gainSeries.map(s => s.name)],
    [1, 2, 5, 10, 20, 30, 50].map(share => {
      const i = gains.reviewed.indexOf(share);
      return [`${share}%`, ...gainSeries.map(s => `${found(s.key, i).toFixed(1)}%`)];
    }));
  const slider = document.getElementById("review-share");
  slider.addEventListener("input", () => updateArchivist(+slider.value));
  drawGains();
  updateArchivist(+slider.value);
  setupGuess();
}

// the slider and chart stay hidden until the visitor guesses what the model finds at 5%
function setupGuess() {
  const buttons = document.querySelectorAll("#guess button");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      buttons.forEach(b => { b.disabled = true; });
      button.classList.add("chosen");
      document.getElementById("guess-result").textContent =
        `You guessed about ${button.dataset.guess}%. The model finds ${facts.top5}%, and random checks find 5%. ` +
        `Move the slider below to try other shares.`;
      document.getElementById("archive-results").hidden = false;
      drawGains();   // the chart was drawn while hidden, so draw it again at its real width
      updateArchivist(+document.getElementById("review-share").value);
    });
  }
}

function updateArchivist(share) {
  const i = gains.reviewed.indexOf(share);
  document.getElementById("review-out").textContent = `${share}%`;
  document.getElementById("review-day").textContent =
    `That is about ${comma(Math.round(share / 100 * gains.posts_per_day))} posts a day across the ` +
    `${comma(gains.all_accounts)} accounts studied here (account wipes not counted).`;
  fillTable("readout", ["Posts chosen by", "Deletions found", `Of ${comma(gains.test_deleted)} deletions`],
    gainSeries.map(s => [s.name, `${found(s.key, i).toFixed(1)}%`,
                         comma(Math.round(found(s.key, i) * gains.test_deleted / 100))]));
  // a short line in each row's color, so the table is also the chart's legend
  gainSeries.forEach((s, k) => {
    const key = document.createElement("span");
    key.className = "linekey";
    key.style.background = s.color;
    document.getElementById("readout").rows[k + 1].cells[0].prepend(key, " ");
  });
  gainsChart.mark(i);
}

function drawGains() {
  const host = document.getElementById("gains-chart");
  const width = Math.max(host.clientWidth, 280);   // a hidden page reports 0
  const height = Math.round(Math.max(240, Math.min(340, width * 0.55)));
  const m = { top: 30, right: 16, bottom: 44, left: 44 };
  const x = d3.scaleLinear([0, MAX_REVIEW], [m.left, width - m.right]);
  const y = d3.scaleLinear([0, 100], [height - m.bottom, m.top]);
  const shown = d3.range(gains.reviewed.length).filter(i => gains.reviewed[i] <= MAX_REVIEW);

  const svg = d3.create("svg").attr("viewBox", [0, 0, width, height]).attr("role", "img")
    .attr("aria-label", "Share of deleted posts found by share of posts checked, for the model and for random checks");
  svg.append("g").attr("class", "grid").selectAll("line").data([25, 50, 75, 100]).join("line")
    .attr("x1", m.left).attr("x2", width - m.right).attr("y1", y).attr("y2", y);
  svg.append("line").attr("class", "axis-line")
    .attr("x1", m.left).attr("x2", width - m.right).attr("y1", y(0)).attr("y2", y(0));
  svg.append("g").selectAll("text").data([0, 25, 50, 75, 100]).join("text")
    .attr("x", m.left - 8).attr("y", y).attr("dy", "0.32em").attr("text-anchor", "end").text(d => `${d}%`);
  svg.append("g").selectAll("text").data(d3.range(0, MAX_REVIEW + 1, 10)).join("text")
    .attr("x", x).attr("y", height - m.bottom + 18).attr("text-anchor", "middle").text(d => `${d}%`);
  svg.append("text").attr("x", (m.left + width - m.right) / 2).attr("y", height - 6)
    .attr("text-anchor", "middle").text("Share of posts checked");
  svg.append("text").attr("x", m.left - 36).attr("y", 10).text("Share of deletions found");

  for (const s of gainSeries.slice().reverse()) {
    svg.append("path")
      .attr("d", d3.line().x(i => x(gains.reviewed[i])).y(i => y(found(s.key, i)))(shown))
      .style("fill", "none").style("stroke", s.color).style("stroke-width", 2)
      .style("stroke-linejoin", "round").style("stroke-linecap", "round");
  }

  // marker for the slider value, and a crosshair that follows the pointer
  const marker = svg.append("g");
  marker.append("line").attr("class", "marker").attr("y1", y(0)).attr("y2", m.top);
  // the main model's dot is drawn last so it stays on top
  const dots = marker.selectAll("circle").data(gainSeries.slice().reverse()).join("circle").attr("r", 5)
    .style("fill", s => s.color).style("stroke", "#fff").style("stroke-width", 2);
  const hover = svg.append("line").attr("class", "marker").attr("y1", y(0)).attr("y2", m.top)
    .style("opacity", 0.5).attr("visibility", "hidden");

  function nearest(event) {
    const share = x.invert(d3.pointer(event)[0]);
    return d3.least(shown, i => Math.abs(gains.reviewed[i] - share));
  }
  svg.append("rect").attr("x", m.left).attr("y", m.top).attr("width", width - m.left - m.right)
    .attr("height", height - m.top - m.bottom).style("fill", "transparent").style("cursor", "crosshair")
    .on("pointermove", event => {
      const i = nearest(event);
      hover.attr("x1", x(gains.reviewed[i])).attr("x2", x(gains.reviewed[i])).attr("visibility", "visible");
      showTooltip(event, [{ text: `Checking ${gains.reviewed[i]}% of posts`, muted: true },
        ...gainSeries.map(s => ({ text: `${found(s.key, i).toFixed(1)}%  ${s.name}`, key: s.color }))]);
    })
    .on("pointerleave", () => { hover.attr("visibility", "hidden"); hideTooltip(); })
    .on("click", event => {
      const slider = document.getElementById("review-share");
      slider.value = Math.max(+slider.min, gains.reviewed[nearest(event)]);
      updateArchivist(+slider.value);
    });

  host.replaceChildren(svg.node());
  gainsChart = {
    mark(i) {
      marker.select("line").attr("x1", x(gains.reviewed[i])).attr("x2", x(gains.reviewed[i]));
      dots.attr("cx", x(gains.reviewed[i])).attr("cy", s => y(found(s.key, i)));
    },
  };
}

// ---------- comparison page: three comparisons ----------

let compareView = "pooled";
let compareChart = null;
// rows with a gray band: one row the visitor clicked, or all contested issues at once
let highlighted = new Set(["Voting and elections"]);

// topics and K-means groups on contested political issues
const CONTESTED = new Set(["Rights, abortion and the courts", "Israel, Gaza and Ukraine", "Trump, Biden and Harris",
  "Border and immigration", "Media appearances and investigations", "Trump and his administration",
  "Biden administration and the border"]);

function markHighlighted(host, names) {
  d3.select(host).selectAll("g.row").classed("pinned", d => names.has(d.name));
}

function compareRows(view) {
  if (view === "stm") {
    return STM_DATA.topics.filter(t => t.name).map(t => ({
      key: `t${t.topic}`, name: t.name, ratio: t.ratio, low: t.low, high: t.high,
      words: `Top words (stemmed): ${t.frex_words}`,
      detail: `${t.share_deleted.toFixed(1)}% of deleted posts, ${t.share_kept.toFixed(1)}% of kept posts`,
    }));
  }
  // the same order in both K-means views, so the dots move when the comparison changes
  return SITE_DATA.kmeans.slice().sort((a, b) => b.ratio_pooled - a.ratio_pooled).map(c => ({
    key: `k${c.cluster}`, name: c.name, ratio: c[`ratio_${view}`], low: c[`low_${view}`], high: c[`high_${view}`],
    pooled: c.ratio_pooled, words: `Top words: ${c.top_words}`,
    detail: `With all posts pooled: ${c.ratio_pooled.toFixed(2)}; ${c.deletion_rate.toFixed(2)}% of its posts deleted`,
  }));
}

const direction = d => (d.low > 1 ? colors.more : d.high < 1 ? colors.less : colors.same);

function compareCaption(view) {
  const find = (rows, name) => rows.find(r => r.name === name);
  const k = compareRows(view === "stm" ? "pooled" : view);
  if (view === "pooled") {
    const policy = ["Legislation and funding", "Health care", "Biden administration and the border"]
      .map(n => find(k, n).ratio);
    return `With all posts pooled, voting and election posts are ${find(k, "Voting and elections").ratio.toFixed(2)} ` +
      `times as common among deleted posts as among kept posts, and the three policy groups ` +
      `${d3.min(policy).toFixed(2)} to ${d3.max(policy).toFixed(2)} times. This comparison mixes politicians, so a ` +
      `few accounts that delete a lot can create these differences.`;
  }
  if (view === "within") {
    return `Here each deleted post is compared with up to five kept posts by the same politician in the same month. ` +
      `Hollow circles show the values with all posts pooled. Voting posts drop to ` +
      `${interval(find(k, "Voting and elections"))}, which is no clear difference, and the policy groups move ` +
      `toward 1. Community and district events stay higher, ${interval(find(k, "Community and district events"))}, ` +
      `and holidays stay lower, ${interval(find(k, "Holidays and commemorations"))}.`;
  }
  const s = compareRows("stm");
  return `The topic model uses the same matched sample but splits posts into ${STM_DATA.k} topics. Town halls and ` +
    `live events have the highest value, ${interval(find(s, "Town halls and live events"))}, followed by casual ` +
    `remarks and endorsements. Voting is ${interval(find(s, "Voting and elections"))}. Contested issues show no ` +
    `clear difference: abortion and the courts ${interval(find(s, "Rights, abortion and the courts"))}, Israel, ` +
    `Gaza and Ukraine ${interval(find(s, "Israel, Gaza and Ukraine"))}. Holiday greetings, prices and veterans ` +
    `posts are less common among deleted posts. ${STM_DATA.k - s.length} of the ${STM_DATA.k} topics ` +
    `are not shown because they mix unrelated posts or come from a single campaign.`;
}

const compareTitles = {
  pooled: "Deleted vs. kept posts by K-means group, all posts pooled",
  within: "Deleted vs. kept posts by K-means group, same politician and month",
  stm: "Deleted vs. kept posts by topic, same politician and month",
};

function setupCompare() {
  legend("compare-legend", [[colors.more, "More common among deleted posts"],
    [colors.less, "Less common among deleted posts"], [colors.same, "No clear difference"]], "dotkey");
  // a reloaded page can come back with another comparison or the checkbox already chosen
  compareView = document.querySelector("input[name=view]:checked").value;
  const contested = document.getElementById("contested");
  if (contested.checked) highlighted = new Set(CONTESTED);
  for (const radio of document.querySelectorAll("input[name=view]")) {
    radio.addEventListener("change", () => {
      const before = compareView;
      compareView = radio.value;
      // the two K-means comparisons have the same rows, so the dots can move; the topic model has other rows
      const sameRows = before !== "stm" && compareView !== "stm";
      if (sameRows) compareChart.update(compareRows(compareView), reduceMotion ? 0 : 750, compareView === "within");
      else drawCompare();
      updateCompareText();
    });
  }
  contested.addEventListener("change", () => {
    highlighted = contested.checked ? new Set(CONTESTED) : new Set(["Voting and elections"]);
    markHighlighted(document.getElementById("compare-chart"), highlighted);
  });
  drawCompare();
  updateCompareText();
}

function updateCompareText() {
  document.getElementById("compare-chart-title").textContent = compareTitles[compareView];
  document.getElementById("compare-caption").textContent = compareCaption(compareView);
  const rows = compareRows(compareView);
  fillTable("compare-table", [compareView === "stm" ? "Topic" : "Group of posts", "Deleted / kept",
    "95% interval"], rows.map(r => [r.name, r.ratio.toFixed(2), `${r.low.toFixed(2)} to ${r.high.toFixed(2)}`]));
}

function drawCompare() {
  const host = document.getElementById("compare-chart");
  compareChart = dotChart(host, compareRows(compareView), {
    ghosts: compareView === "within",
    onPick: d => {
      highlighted = new Set([d.name]);
      document.getElementById("contested").checked = false;
      markHighlighted(host, highlighted);
    },
  });
  markHighlighted(host, highlighted);
}

// ---------- overview: topics, same politician and month, contested issues shaded ----------

function drawTopics() {
  const host = document.getElementById("topics-chart");
  const rows = compareRows("stm");
  dotChart(host, rows);
  markHighlighted(host, CONTESTED);
  fillTable("topics-table", ["Topic", "Deleted / kept", "95% interval"],
    rows.map(r => [r.name, r.ratio.toFixed(2), `${r.low.toFixed(2)} to ${r.high.toFixed(2)}`]));
}

// ---------- dot chart: share among deleted posts ÷ share among kept posts, with a 95% interval per row ----------

// rows: [{key, name, ratio, low, high, pooled, detail, words}]; ghosts: hollow circles at the pooled values;
// onPick: called with a row when the visitor clicks it (no click target without it)
function dotChart(host, rows, { ghosts = false, onPick = null } = {}) {
  const width = Math.max(host.clientWidth, 280);
  const narrow = width < 560;   // on phones the label sits above its row
  const rowHeight = narrow ? 42 : rows.length > 12 ? 24 : 32;
  const m = { top: 8, right: 16, bottom: 64, left: narrow ? 8 : Math.min(250, Math.round(width * 0.38)) };
  const height = m.top + rows.length * rowHeight + m.bottom;
  const x = d3.scaleLog([0.4, 2], [m.left, width - m.right]);
  const ticks = [0.5, 0.75, 1, 1.5, 2];
  const lineY = narrow ? rowHeight - 12 : rowHeight / 2;

  const svg = d3.create("svg").attr("viewBox", [0, 0, width, height]).attr("role", "img")
    .attr("aria-label", "Ratio of deleted to kept posts by kind of post");
  svg.append("g").attr("class", "grid").selectAll("line").data(ticks.filter(t => t !== 1)).join("line")
    .attr("x1", x).attr("x2", x).attr("y1", m.top).attr("y2", height - m.bottom);
  svg.append("line").attr("class", "ref-line").attr("x1", x(1)).attr("x2", x(1))
    .attr("y1", m.top).attr("y2", height - m.bottom);
  svg.append("g").selectAll("text").data(ticks).join("text")
    .attr("x", x).attr("y", height - m.bottom + 18).attr("text-anchor", "middle").text(t => `${t}×`);
  svg.append("text").attr("x", x(1) - 8).attr("y", height - 26).attr("text-anchor", "end").text("← kept more");
  svg.append("text").attr("x", x(1) + 8).attr("y", height - 26).text("deleted more →");
  svg.append("text").attr("x", (m.left + width - m.right) / 2).attr("y", height - 4).attr("text-anchor", "middle")
    .text(narrow ? "Share deleted ÷ share kept (log scale)" :
                   "Share among deleted posts ÷ share among kept posts (log scale)");

  const rowGroups = svg.append("g").selectAll("g").data(rows.map(r => ({ ...r })), d => d.key).join("g")
    .attr("class", "row").attr("transform", (d, i) => `translate(0,${m.top + i * rowHeight})`);
  rowGroups.append("rect").attr("class", "pin-bg").attr("x", 0).attr("width", width).attr("height", rowHeight)
    .attr("rx", 4);
  rowGroups.append("text").attr("class", "row-label")
    .attr("x", narrow ? m.left : m.left - 12).attr("y", narrow ? 13 : rowHeight / 2).attr("dy", "0.32em")
    .attr("text-anchor", narrow ? "start" : "end").text(d => d.name);
  rowGroups.append("line").attr("class", "ci").attr("y1", lineY).attr("y2", lineY)
    .style("stroke-width", 2).style("stroke-linecap", "round");
  rowGroups.append("circle").attr("class", "ghost").attr("cy", lineY).attr("r", 5)
    .style("fill", "none").style("stroke", "var(--gray)").style("stroke-width", 1.5);
  rowGroups.append("circle").attr("class", "dot").attr("cy", lineY).attr("r", 5)
    .style("stroke", "#fff").style("stroke-width", 2);
  // the whole row is the hover target, and the click and keyboard target when onPick is given
  const target = rowGroups.append("rect").attr("x", 0).attr("width", width).attr("height", rowHeight)
    .style("fill", "transparent").attr("tabindex", 0)
    .on("pointermove focus", (event, d) => showTooltip(event, [
      { text: `${d.ratio.toFixed(2)}× as common among deleted posts`, strong: true },
      { text: `95% interval ${d.low.toFixed(2)} to ${d.high.toFixed(2)}`, muted: true },
      { text: d.name }, { text: d.detail, muted: true }, { text: d.words, muted: true }]))
    .on("pointerleave blur", hideTooltip);
  if (onPick) {
    target.style("cursor", "pointer").on("click", (event, d) => onPick(d))
      .on("keydown", (event, d) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onPick(d); } });
  }

  function update(newRows, duration, showGhosts) {
    const byKey = new Map(newRows.map(r => [r.key, r]));
    rowGroups.each(function (d) { Object.assign(d, byKey.get(d.key)); });
    const t = svg.transition().duration(duration).ease(d3.easeCubicInOut);
    rowGroups.select(".ci").transition(t).attr("x1", d => x(d.low)).attr("x2", d => x(d.high))
      .style("stroke", direction);
    rowGroups.select(".ghost").transition(t).attr("cx", d => x(d.pooled ?? d.ratio))
      .style("opacity", showGhosts ? 1 : 0);
    rowGroups.select(".dot").transition(t).attr("cx", d => x(d.ratio)).style("fill", direction);
  }
  update(rows, 0, ghosts);
  host.replaceChildren(svg.node());
  return { update };
}

// ---------- start: each page runs only the parts it has ----------

const has = id => document.getElementById(id) !== null;
if (has("kinds-bar")) { drawKinds(); drawWipeGroups(); }
if (has("found-bars")) drawFound();
if (has("similarity-chart")) drawSimilarity();
if (has("monthly-chart")) drawMonthly();
if (has("topics-chart")) { legend("topics-legend", [[colors.more, "More common among deleted posts"],
  [colors.less, "Less common among deleted posts"], [colors.same, "No clear difference"]], "dotkey"); drawTopics(); }
if (has("quiz-panel")) setupQuiz();
if (has("gains-chart")) setupArchivist();
if (has("compare-chart")) setupCompare();

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (has("kinds-bar")) fitKindLabels();
    if (has("monthly-chart")) drawMonthly();
    if (has("topics-chart")) drawTopics();
    if (has("similarity-chart")) drawSimilarity();
    if (has("gains-chart")) {
      drawGains();
      updateArchivist(+document.getElementById("review-share").value);
    }
    if (has("compare-chart")) drawCompare();
  }, 150);
});
