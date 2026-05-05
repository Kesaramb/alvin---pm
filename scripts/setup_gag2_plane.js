const BASE_URL = "https://plane.167.86.81.161.nip.io";
const WORKSPACE = "geeksaroundglobe";
const PROJECT_NAME = "Geeksaroundglobe Migration to GAG 2 0";
const PROJECT_IDENTIFIER = "GAG20";
const TODAY = "2026-05-04";
const CUTOVER_END = "2026-05-05";
const POST_CUTOVER_END = "2026-05-11";

const apiKey = process.env.PLANE_API_KEY;
if (!apiKey) {
  throw new Error("PLANE_API_KEY is required");
}

const headers = {
  "Content-Type": "application/json",
  "X-API-Key": apiKey,
};

async function api(path, { method = "GET", body, allow404 = false } = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = text;
  }
  if (!res.ok && !(allow404 && res.status === 404)) {
    throw new Error(`${method} ${path} failed ${res.status}: ${text}`);
  }
  return { status: res.status, json };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function listToHtml(items) {
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function section(title, content) {
  return `<h2>${escapeHtml(title)}</h2>${content}`;
}

function issueDescription(issue) {
  return [
    `<p><strong>Linked Objective:</strong> ${escapeHtml(issue.objective)}</p>`,
    `<p><strong>Linked KR:</strong> ${escapeHtml(issue.kr)}</p>`,
    `<p><strong>Context:</strong> ${escapeHtml(issue.context)}</p>`,
    section("Acceptance Criteria", listToHtml(issue.acceptance)),
    section("Definition of Done", listToHtml([
      "Acceptance criteria are met.",
      "Evidence is attached in Plane or linked in the issue.",
      "Human reviewer accepts the result.",
      "No critical cutover blockers remain.",
    ])),
    section("Dependencies", listToHtml(issue.dependencies)),
    section("AI Agent Support", listToHtml(issue.ai)),
    `<p><strong>Human Reviewer:</strong> ${escapeHtml(issue.reviewer)}</p>`,
    section("Risks", listToHtml(issue.risks)),
  ].join("");
}

async function pagedList(path) {
  const { json } = await api(`${path}${path.includes("?") ? "&" : "?"}per_page=100`);
  if (Array.isArray(json)) return json;
  return json?.results ?? [];
}

async function findOrCreateProject() {
  const projects = await pagedList(`/api/v1/workspaces/${WORKSPACE}/projects/`);
  const existing = projects.find(
    (project) => project.name === PROJECT_NAME || project.identifier === PROJECT_IDENTIFIER,
  );
  if (existing) return { project: existing, created: false };

  const { json } = await api(`/api/v1/workspaces/${WORKSPACE}/projects/`, {
    method: "POST",
    body: {
      name: PROJECT_NAME,
      identifier: PROJECT_IDENTIFIER,
      description:
        "Requested title: geeksaroundglobe.com Migration to gag 2.0. Production migration and cutover project for geeksaroundglobe.com 2.0, focused on zero data loss, SEO parity, safe Cloudflare infrastructure, and day-1 editorial readiness.",
    },
  });
  return { project: json, created: true };
}

async function ensureProjectFeatures(projectId) {
  const { json } = await api(`/api/v1/workspaces/${WORKSPACE}/projects/${projectId}/`, {
    method: "PATCH",
    body: {
      module_view: true,
      cycle_view: true,
      issue_views_view: true,
      page_view: true,
      intake_view: true,
    },
  });
  return json;
}

async function ensureLabels(projectId) {
  const desired = [
    "type:migration",
    "type:validation",
    "type:seo",
    "type:infra",
    "type:editorial",
    "type:decision",
    "type:risk",
    "type:documentation",
    "priority:p0-critical",
    "priority:p1-high",
    "priority:p2-medium",
    "function:engineering",
    "function:seo",
    "function:platform",
    "function:editorial",
    "function:data",
    "okr:zero-data-loss-seo-parity",
    "okr:organic-traffic-preservation",
    "okr:cloudflare-safe-ops",
    "okr:editorial-day-1",
    "scrum:ready",
    "scrum:review-needed",
    "scrum:post-cutover",
    "cutover:today",
    "cutover:monitoring",
  ];

  const existing = await pagedList(`/api/v1/workspaces/${WORKSPACE}/projects/${projectId}/labels/`);
  const byName = new Map(existing.map((label) => [label.name, label]));
  const created = [];
  for (const name of desired) {
    if (byName.has(name)) continue;
    const { json } = await api(`/api/v1/workspaces/${WORKSPACE}/projects/${projectId}/labels/`, {
      method: "POST",
      body: { name },
    });
    byName.set(name, json);
    created.push(json);
  }
  return { byName, created };
}

async function ensurePages(projectId) {
  const existing = await pagedList(`/api/v1/workspaces/${WORKSPACE}/projects/${projectId}/pages/`);
  const existingNames = new Set(existing.map((page) => page.name));

  const pages = [
    {
      name: "01 - Migration & Cutover OKRs",
      description_html: `
        <h1>Migration & Cutover OKRs</h1>
        <h2>Objective 1: Ship geeksaroundglobe.com 2.0 to production today with zero data loss and SEO parity.</h2>
        <ul>
          <li>KR1.1: 100% of currently-published WP posts (~7,137) live on new stack, status=published.</li>
          <li>KR1.2: >=99% of currently-published WP pages (~44) live.</li>
          <li>KR1.3: Top 500 legacy URLs return 200 or correct 301, with zero unintended 404s.</li>
          <li>KR1.4: All featured and in-body images load from media.geeksaroundglobe.com R2 hostname as configured.</li>
          <li>KR1.5: pnpm migrate:validate green; drift <=1%.</li>
        </ul>
        <h2>Objective 2: Preserve organic search traffic through cutover.</h2>
        <ul>
          <li>KR2.1: Net-worth/Shark Tank top-200 landing pages map 1:1.</li>
          <li>KR2.2: GA4 + GSC verified within 24h of cutover; sitemap submitted.</li>
          <li>KR2.3: 7-day post-cutover crawl errors in GSC less than 5% above baseline.</li>
          <li>KR2.4: Core Web Vitals p75 LCP <=2.5s on mobile for top 50 URLs.</li>
        </ul>
        <h2>Objective 3: Operate the new platform safely on Cloudflare infra.</h2>
        <ul>
          <li>KR3.1: R2 bucket live with custom hostname; CORS scoped to site origin.</li>
          <li>KR3.2: Production Postgres provisioned with daily snapshots.</li>
          <li>KR3.3: PAYLOAD_SECRET, R2_*, RESEND_API_KEY set in host secrets manager, not committed.</li>
          <li>KR3.4: Rollback runbook validated; DNS revert path tested.</li>
        </ul>
        <h2>Objective 4: Editorial team can publish on day 1.</h2>
        <ul>
          <li>KR4.1: Admin login works; 1 test post published end-to-end.</li>
          <li>KR4.2: Live preview + draft preview functional with PAYLOAD_PREVIEW_SECRET.</li>
          <li>KR4.3: Resend transactional email send verified for newsletter confirmation and contact form.</li>
        </ul>
      `,
    },
    {
      name: "02 - Sprint 01 Cutover Plan",
      description_html: `
        <h1>Sprint 01 - Migration & Cutover</h1>
        <p><strong>Sprint Goal:</strong> By the end of May 4, 2026, geeksaroundglobe.com 2.0 is live with zero data loss, SEO parity, safe Cloudflare infrastructure, and a proven editorial publish path.</p>
        <h2>Committed Scope</h2>
        <ul>
          <li>Migration count validation for posts and pages.</li>
          <li>Top URL and SEO mapping validation.</li>
          <li>R2 media, Postgres, secrets, rollback, GA4, GSC, and sitemap checks.</li>
          <li>Admin login, test publishing, previews, and transactional email verification.</li>
        </ul>
        <h2>Definition of Done</h2>
        <ul>
          <li>Each issue has evidence attached or linked.</li>
          <li>Cutover blockers are visible in Plane.</li>
          <li>Human reviewer accepts the issue.</li>
          <li>No work is marked Done on AI output alone.</li>
        </ul>
      `,
    },
    {
      name: "03 - SEO Parity Checklist",
      description_html: `
        <h1>SEO Parity Checklist</h1>
        <ul>
          <li>Top 500 legacy URLs return 200 or intended 301.</li>
          <li>Net-worth/Shark Tank top-200 landing pages map 1:1.</li>
          <li>Sitemap is generated and submitted in GSC.</li>
          <li>GA4 and GSC are verified within 24 hours of cutover.</li>
          <li>Unintended 404s are treated as P0 cutover blockers.</li>
        </ul>
      `,
    },
    {
      name: "04 - Cloudflare Infrastructure Checklist",
      description_html: `
        <h1>Cloudflare Infrastructure Checklist</h1>
        <ul>
          <li>R2 bucket is live with custom hostname.</li>
          <li>CORS is scoped to the site origin.</li>
          <li>Production Postgres is provisioned with daily snapshots.</li>
          <li>Production secrets are present only in the host secrets manager.</li>
          <li>Rollback runbook and DNS revert path are validated before final cutover.</li>
        </ul>
      `,
    },
    {
      name: "05 - Editorial Day 1 Checklist",
      description_html: `
        <h1>Editorial Day 1 Checklist</h1>
        <ul>
          <li>Admin login works for the editorial team.</li>
          <li>One test post is published end-to-end.</li>
          <li>Live preview and draft preview work with preview secret.</li>
          <li>Newsletter confirmation and contact form transactional emails send correctly.</li>
        </ul>
      `,
    },
    {
      name: "06 - Risk & Decision Log",
      description_html: `
        <h1>Risk & Decision Log</h1>
        <h2>Known Risks</h2>
        <ul>
          <li>Unintended 404s on high-value legacy URLs.</li>
          <li>Media hostname or CORS misconfiguration.</li>
          <li>Migration drift above 1%.</li>
          <li>Secrets missing from production host configuration.</li>
          <li>Editorial publishing blocked on day 1.</li>
        </ul>
        <h2>Decision Gates</h2>
        <ul>
          <li>Go/no-go cutover checkpoint.</li>
          <li>Rollback decision if validation or high-value URL checks fail.</li>
        </ul>
      `,
    },
  ];

  const created = [];
  for (const page of pages) {
    if (existingNames.has(page.name)) continue;
    const { json } = await api(`/api/v1/workspaces/${WORKSPACE}/projects/${projectId}/pages/`, {
      method: "POST",
      body: page,
    });
    created.push(json);
  }
  return created;
}

async function getStates(projectId) {
  const states = await pagedList(`/api/v1/workspaces/${WORKSPACE}/projects/${projectId}/states/`);
  const byName = new Map(states.map((state) => [state.name, state]));
  return {
    states,
    backlog: byName.get("Backlog") ?? states.find((state) => state.group === "backlog"),
    todo: byName.get("Todo") ?? states.find((state) => state.group === "unstarted"),
  };
}

async function ensureCycle(projectId, userId) {
  const cycles = await pagedList(`/api/v1/workspaces/${WORKSPACE}/projects/${projectId}/cycles/`);
  const existing = cycles.find((cycle) => cycle.name === "Sprint 01 - Migration & Cutover");
  if (existing) return { cycle: existing, created: false };

  const description = [
    "Sprint Goal:",
    "By the end of May 4, 2026, geeksaroundglobe.com 2.0 is live with zero data loss, SEO parity, safe Cloudflare infrastructure, and a proven editorial publish path.",
    "",
    "Linked OKRs:",
    "Objective 1 - Ship GAG 2.0 today with zero data loss and SEO parity.",
    "Objective 2 - Preserve organic search traffic through cutover.",
    "Objective 3 - Operate the new platform safely on Cloudflare infra.",
    "Objective 4 - Editorial team can publish on day 1.",
    "",
    "Definition of Done:",
    "A working production increment is validated, evidence is attached, blockers are visible, and a human reviewer accepts completion.",
  ].join("\n");

  const { json } = await api(`/api/v1/workspaces/${WORKSPACE}/projects/${projectId}/cycles/`, {
    method: "POST",
    body: {
      name: "Sprint 01 - Migration & Cutover",
      description,
      start_date: TODAY,
      end_date: CUTOVER_END,
      owned_by: userId,
      timezone: "Asia/Colombo",
      project_id: projectId,
    },
  });
  return { cycle: json, created: true };
}

function issueData(labelMap, todoState, backlogState, userId) {
  const l = (...names) => names.map((name) => labelMap.get(name)?.id).filter(Boolean);
  const committed = true;
  const backlog = false;
  const base = { reviewer: "PMO Lead / Kesara", assignees: [userId] };
  return [
    {
      name: "Cutover go/no-go checkpoint and evidence packet",
      objective: "Migration & Cutover Governance",
      kr: "Decision gate across all objectives",
      context: "The cutover needs one explicit checkpoint so production does not move forward on partial or undocumented evidence.",
      acceptance: [
        "All P0 validation issues have evidence linked or a visible blocker.",
        "Known rollback conditions are documented.",
        "Go/no-go decision is recorded before final DNS or production traffic switch.",
      ],
      dependencies: ["Migration validation output", "URL audit output", "Infra verification", "Editorial verification"],
      ai: ["Summarize issue evidence into a go/no-go checklist.", "Flag missing proof or contradictions."],
      risks: ["Hidden blocker appears after DNS switch.", "Partial validation is treated as complete."],
      priority: "urgent",
      state: todoState.id,
      target_date: TODAY,
      committed,
      labels: l("type:decision", "priority:p0-critical", "scrum:ready", "cutover:today"),
      ...base,
    },
    {
      name: "Validate 100% of published WP posts migrated as published",
      objective: "Objective 1 - Ship geeksaroundglobe.com 2.0 with zero data loss and SEO parity",
      kr: "KR1.1 - 100% of currently-published WP posts (~7,137) live on new stack, status=published",
      context: "Post migration count and publish status are the core zero-data-loss check for the production cutover.",
      acceptance: [
        "Published WP source count is captured.",
        "New stack published post count matches expected ~7,137 or every delta is explained.",
        "Sample checks confirm migrated posts are publicly reachable.",
      ],
      dependencies: ["WordPress source export/API", "New stack database", "Migration logs"],
      ai: ["Compare source and target counts.", "Draft drift summary from validation logs."],
      risks: ["Draft/private posts counted incorrectly.", "Some published posts imported with wrong status."],
      priority: "urgent",
      state: todoState.id,
      target_date: TODAY,
      committed,
      labels: l("type:migration", "type:validation", "function:data", "priority:p0-critical", "okr:zero-data-loss-seo-parity", "scrum:ready", "cutover:today"),
      ...base,
    },
    {
      name: "Validate >=99% of published WP pages migrated",
      objective: "Objective 1 - Ship geeksaroundglobe.com 2.0 with zero data loss and SEO parity",
      kr: "KR1.2 - >=99% of currently-published WP pages (~44) live",
      context: "Pages often contain high-value evergreen or legal content and must survive the migration.",
      acceptance: [
        "Published WP page source count is captured.",
        "At least 99% of expected pages are live on the new stack.",
        "Any missing pages are documented with owner decision.",
      ],
      dependencies: ["WordPress pages export/API", "New stack routing", "Migration logs"],
      ai: ["Compare page slugs between source and target.", "Prepare exception list."],
      risks: ["Page routes differ from legacy URLs.", "Low page count hides a high-impact missing page."],
      priority: "high",
      state: todoState.id,
      target_date: TODAY,
      committed,
      labels: l("type:migration", "type:validation", "function:data", "priority:p1-high", "okr:zero-data-loss-seo-parity", "scrum:ready", "cutover:today"),
      ...base,
    },
    {
      name: "Verify top 500 legacy URLs return 200 or intended 301",
      objective: "Objective 1 - Ship geeksaroundglobe.com 2.0 with zero data loss and SEO parity",
      kr: "KR1.3 - Top 500 legacy URLs return 200 or correct 301, zero unintended 404s",
      context: "Unintended 404s during cutover can directly damage organic traffic and user trust.",
      acceptance: [
        "Top 500 URL list is tested against production or final staging hostname.",
        "Every URL returns 200 or an intended 301.",
        "Unintended 404s are fixed or listed as P0 blockers.",
      ],
      dependencies: ["Top 500 legacy URL audit", "Redirect map", "Production routing"],
      ai: ["Classify URL test output.", "Prepare blocker list by URL pattern."],
      risks: ["Redirect loops.", "Trailing slash or category path mismatches."],
      priority: "urgent",
      state: todoState.id,
      target_date: TODAY,
      committed,
      labels: l("type:seo", "type:validation", "function:seo", "priority:p0-critical", "okr:zero-data-loss-seo-parity", "scrum:ready", "cutover:today"),
      ...base,
    },
    {
      name: "Verify all featured and in-body images load from R2 media hostname",
      objective: "Objective 1 - Ship geeksaroundglobe.com 2.0 with zero data loss and SEO parity",
      kr: "KR1.4 - All featured + in-body images load from media.geeksaroundglobe.com (R2)",
      context: "Media loss creates broken articles and undermines both user experience and SEO quality signals.",
      acceptance: [
        "Featured images load on sampled migrated posts.",
        "In-body images load on sampled long-form posts.",
        "Image URLs use the approved R2 media hostname.",
      ],
      dependencies: ["R2 bucket", "Media migration output", "Article render checks"],
      ai: ["Scan rendered pages for broken image URLs.", "Summarize hostname violations."],
      risks: ["Mixed old/new media hostnames.", "CORS or asset cache issues."],
      priority: "urgent",
      state: todoState.id,
      target_date: TODAY,
      committed,
      labels: l("type:migration", "type:validation", "function:engineering", "priority:p0-critical", "okr:zero-data-loss-seo-parity", "scrum:ready", "cutover:today"),
      ...base,
    },
    {
      name: "Run migration validation and confirm drift <=1%",
      objective: "Objective 1 - Ship geeksaroundglobe.com 2.0 with zero data loss and SEO parity",
      kr: "KR1.5 - pnpm migrate:validate green; drift <=1%",
      context: "The formal migration validator is the evidence spine for the cutover decision.",
      acceptance: [
        "`pnpm migrate:validate` completes successfully.",
        "Drift is <=1%.",
        "Validation output is linked in Plane.",
      ],
      dependencies: ["Migration validation script", "Source database/export", "Target database"],
      ai: ["Interpret validation output.", "Flag unresolved drift categories."],
      risks: ["Validation script passes despite excluded content types.", "Drift threshold hides a high-value mismatch."],
      priority: "urgent",
      state: todoState.id,
      target_date: TODAY,
      committed,
      labels: l("type:validation", "function:engineering", "function:data", "priority:p0-critical", "okr:zero-data-loss-seo-parity", "scrum:ready", "cutover:today"),
      ...base,
    },
    {
      name: "Verify top 200 Net Worth and Shark Tank landing page mappings",
      objective: "Objective 2 - Preserve organic search traffic through cutover",
      kr: "KR2.1 - Net-worth/Shark Tank top-200 landing pages all map 1:1",
      context: "These are high-value organic landing pages and must preserve exact destination intent through migration.",
      acceptance: [
        "Top-200 mapping audit is attached or linked.",
        "All 200 URLs have a target mapping or documented exception.",
        "The known 199/200 audit result is resolved or the remaining URL has a decision.",
      ],
      dependencies: ["Net-worth/Shark Tank URL audit", "Redirect map", "New stack routes"],
      ai: ["Find the missing or unresolved mapping.", "Produce final mapping exception table."],
      risks: ["One high-value URL is left unmapped.", "Canonical or redirect target is wrong."],
      priority: "urgent",
      state: todoState.id,
      target_date: TODAY,
      committed,
      labels: l("type:seo", "type:validation", "function:seo", "priority:p0-critical", "okr:organic-traffic-preservation", "scrum:ready", "cutover:today"),
      ...base,
    },
    {
      name: "Verify GA4, GSC, and sitemap submission within 24h",
      objective: "Objective 2 - Preserve organic search traffic through cutover",
      kr: "KR2.2 - GA4 + GSC verified within 24h of cutover; sitemap submitted",
      context: "Analytics and search verification must be ready immediately after cutover so traffic and crawl issues are visible.",
      acceptance: [
        "GA4 realtime or debug signal is verified.",
        "Google Search Console ownership is verified.",
        "Sitemap is submitted and submission evidence is linked.",
      ],
      dependencies: ["GA4 property", "GSC property", "Production sitemap URL"],
      ai: ["Prepare verification checklist.", "Summarize evidence from screenshots or notes."],
      risks: ["Search verification lags after DNS cutover.", "Sitemap includes stale or non-production URLs."],
      priority: "high",
      state: todoState.id,
      target_date: CUTOVER_END,
      committed,
      labels: l("type:seo", "type:validation", "function:seo", "priority:p1-high", "okr:organic-traffic-preservation", "scrum:ready", "cutover:today"),
      ...base,
    },
    {
      name: "Monitor 7-day post-cutover GSC crawl errors against baseline",
      objective: "Objective 2 - Preserve organic search traffic through cutover",
      kr: "KR2.3 - 7-day post-cutover crawl errors in GSC <5% above baseline",
      context: "This cannot honestly be completed during cutover day and should be reviewed after a week of GSC data.",
      acceptance: [
        "Baseline crawl error count is recorded.",
        "7-day post-cutover crawl errors are exported or screenshotted.",
        "Increase is less than 5% above baseline or exceptions are triaged.",
      ],
      dependencies: ["GSC baseline", "Post-cutover GSC data", "URL remediation owner"],
      ai: ["Compare baseline and 7-day export.", "Group crawl errors by pattern."],
      risks: ["Delayed GSC data hides early routing problems.", "Soft 404s are missed."],
      priority: "medium",
      state: backlogState.id,
      target_date: POST_CUTOVER_END,
      committed: backlog,
      labels: l("type:seo", "type:validation", "function:seo", "priority:p2-medium", "okr:organic-traffic-preservation", "scrum:post-cutover", "cutover:monitoring"),
      ...base,
    },
    {
      name: "Measure mobile p75 LCP for top 50 URLs",
      objective: "Objective 2 - Preserve organic search traffic through cutover",
      kr: "KR2.4 - Core Web Vitals p75 LCP <=2.5s on mobile for top 50 URLs",
      context: "Performance needs a post-cutover measurement loop because p75 field data and high-value URL behavior can diverge from lab checks.",
      acceptance: [
        "Top 50 URL list is defined.",
        "Mobile LCP data is gathered using the agreed source.",
        "URLs above 2.5s p75 LCP are converted into follow-up optimization issues.",
      ],
      dependencies: ["Top 50 URL list", "CWV measurement source", "Performance owner"],
      ai: ["Cluster slow URLs by template or media pattern.", "Draft follow-up optimization backlog."],
      risks: ["Field data lag.", "Heavy media templates regress after cutover."],
      priority: "medium",
      state: backlogState.id,
      target_date: POST_CUTOVER_END,
      committed: backlog,
      labels: l("type:seo", "type:validation", "function:seo", "priority:p2-medium", "okr:organic-traffic-preservation", "scrum:post-cutover", "cutover:monitoring"),
      ...base,
    },
    {
      name: "Verify R2 bucket custom hostname and scoped CORS",
      objective: "Objective 3 - Operate the new platform safely on Cloudflare infra",
      kr: "KR3.1 - R2 bucket live with custom hostname; CORS scoped to site origin",
      context: "The media layer must be live and scoped before production traffic depends on it.",
      acceptance: [
        "R2 bucket is reachable through the custom hostname.",
        "CORS allows the production site origin and does not allow unnecessary origins.",
        "A media asset fetch test is linked.",
      ],
      dependencies: ["Cloudflare R2", "Custom hostname DNS", "CORS policy"],
      ai: ["Review CORS policy for obvious over-broad origins.", "Summarize media fetch checks."],
      risks: ["Over-broad CORS.", "Hostname DNS or SSL mismatch."],
      priority: "urgent",
      state: todoState.id,
      target_date: TODAY,
      committed,
      labels: l("type:infra", "type:validation", "function:platform", "priority:p0-critical", "okr:cloudflare-safe-ops", "scrum:ready", "cutover:today"),
      ...base,
    },
    {
      name: "Verify production Postgres daily snapshots",
      objective: "Objective 3 - Operate the new platform safely on Cloudflare infra",
      kr: "KR3.2 - Production Postgres provisioned with daily snapshots",
      context: "The production database needs a recovery path before cutover.",
      acceptance: [
        "Production Postgres instance is identified.",
        "Daily snapshot schedule is enabled.",
        "Restore or snapshot evidence is linked.",
      ],
      dependencies: ["Production Postgres provider", "Backup settings", "Access to snapshot evidence"],
      ai: ["Draft backup verification checklist.", "Summarize evidence for reviewer."],
      risks: ["Snapshots configured on the wrong environment.", "Retention policy is insufficient."],
      priority: "urgent",
      state: todoState.id,
      target_date: TODAY,
      committed,
      labels: l("type:infra", "type:validation", "function:platform", "priority:p0-critical", "okr:cloudflare-safe-ops", "scrum:ready", "cutover:today"),
      ...base,
    },
    {
      name: "Verify production secrets are set in host secrets manager only",
      objective: "Objective 3 - Operate the new platform safely on Cloudflare infra",
      kr: "KR3.3 - PAYLOAD_SECRET, R2_*, RESEND_API_KEY set in host secrets manager and not committed",
      context: "Production secrets must be present for runtime behavior without being exposed in git or issue bodies.",
      acceptance: [
        "Required secret names are confirmed in the host secrets manager.",
        "No secret values are pasted into Plane or committed to the repo.",
        "Application runtime can read required secret names.",
      ],
      dependencies: ["Host secrets manager", "Deployment environment", "Secret naming checklist"],
      ai: ["Check code/config for required secret names only.", "Flag accidental secret exposure patterns without printing values."],
      risks: ["Secret values leaked during verification.", "Missing secret causes runtime failure."],
      priority: "urgent",
      state: todoState.id,
      target_date: TODAY,
      committed,
      labels: l("type:infra", "type:validation", "function:platform", "priority:p0-critical", "okr:cloudflare-safe-ops", "scrum:ready", "cutover:today"),
      ...base,
    },
    {
      name: "Validate rollback runbook and DNS revert path",
      objective: "Objective 3 - Operate the new platform safely on Cloudflare infra",
      kr: "KR3.4 - Rollback runbook validated; DNS revert path tested",
      context: "Rollback needs to be known before production traffic moves, not invented during an incident.",
      acceptance: [
        "Rollback runbook is documented or linked.",
        "DNS revert path is tested or dry-run evidence is recorded.",
        "Rollback owner and decision trigger are clear.",
      ],
      dependencies: ["Cloudflare DNS access", "Old stack availability", "Rollback runbook"],
      ai: ["Review runbook for missing steps.", "Create rollback decision checklist."],
      risks: ["Old stack not actually ready for revert.", "TTL or cache behavior delays rollback."],
      priority: "urgent",
      state: todoState.id,
      target_date: TODAY,
      committed,
      labels: l("type:infra", "type:documentation", "function:platform", "priority:p0-critical", "okr:cloudflare-safe-ops", "scrum:ready", "cutover:today"),
      ...base,
    },
    {
      name: "Verify admin login and publish one test post end-to-end",
      objective: "Objective 4 - Editorial team can publish on day 1",
      kr: "KR4.1 - Admin login works; 1 test post published end-to-end",
      context: "The migration is not operationally ready unless editorial can log in and publish on day 1.",
      acceptance: [
        "Admin login succeeds for the intended user.",
        "One test post is created, published, viewed publicly, then handled according to editorial policy.",
        "Evidence is linked without exposing credentials.",
      ],
      dependencies: ["Admin account", "Production CMS", "Editorial reviewer"],
      ai: ["Draft publish-test checklist.", "Summarize screenshots or notes into review evidence."],
      risks: ["Admin access works for developer but not editorial team.", "Published test content remains live unintentionally."],
      priority: "urgent",
      state: todoState.id,
      target_date: TODAY,
      committed,
      labels: l("type:editorial", "type:validation", "function:editorial", "priority:p0-critical", "okr:editorial-day-1", "scrum:ready", "cutover:today"),
      ...base,
    },
    {
      name: "Verify live preview and draft preview with PAYLOAD_PREVIEW_SECRET",
      objective: "Objective 4 - Editorial team can publish on day 1",
      kr: "KR4.2 - Live preview + draft preview functional with PAYLOAD_PREVIEW_SECRET",
      context: "Preview is critical for editorial confidence and safe publishing on the new stack.",
      acceptance: [
        "Live preview works for published content.",
        "Draft preview works for unpublished changes.",
        "Preview secret is configured without exposing the value.",
      ],
      dependencies: ["Payload preview config", "Preview secret", "CMS admin session"],
      ai: ["Check preview route behavior from evidence.", "List likely causes if preview fails."],
      risks: ["Preview works locally but not production.", "Preview secret leaks into logs or docs."],
      priority: "high",
      state: todoState.id,
      target_date: TODAY,
      committed,
      labels: l("type:editorial", "type:validation", "function:editorial", "priority:p1-high", "okr:editorial-day-1", "scrum:ready", "cutover:today"),
      ...base,
    },
    {
      name: "Verify Resend transactional emails for newsletter and contact form",
      objective: "Objective 4 - Editorial team can publish on day 1",
      kr: "KR4.3 - Resend transactional email send verified for newsletter confirm + contact form",
      context: "Transactional email must work on day 1 for audience and contact workflows.",
      acceptance: [
        "Newsletter confirmation email sends successfully.",
        "Contact form email sends successfully.",
        "Resend evidence is linked without exposing API keys.",
      ],
      dependencies: ["Resend account", "Production environment secrets", "Newsletter/contact routes"],
      ai: ["Summarize email test evidence.", "Flag missing sender/domain verification signals."],
      risks: ["Email domain not verified.", "API key configured in wrong environment."],
      priority: "high",
      state: todoState.id,
      target_date: TODAY,
      committed,
      labels: l("type:editorial", "type:validation", "function:editorial", "priority:p1-high", "okr:editorial-day-1", "scrum:ready", "cutover:today"),
      ...base,
    },
  ];
}

async function ensureWorkItems(projectId, labelMap, todoState, backlogState, userId) {
  const existing = await pagedList(`/api/v1/workspaces/${WORKSPACE}/projects/${projectId}/work-items/`);
  const byName = new Map(existing.map((item) => [item.name, item]));
  const created = [];
  const reused = [];
  const committedIds = [];

  for (const issue of issueData(labelMap, todoState, backlogState, userId)) {
    if (byName.has(issue.name)) {
      const item = byName.get(issue.name);
      reused.push(item);
      if (issue.committed) committedIds.push(item.id);
      continue;
    }
    const body = {
      name: issue.name,
      description_html: issueDescription(issue),
      state: issue.state,
      assignees: issue.assignees,
      priority: issue.priority,
      labels: issue.labels,
      start_date: TODAY,
      target_date: issue.target_date,
    };
    const { json } = await api(`/api/v1/workspaces/${WORKSPACE}/projects/${projectId}/work-items/`, {
      method: "POST",
      body,
    });
    created.push(json);
    if (issue.committed) committedIds.push(json.id);
  }
  return { created, reused, committedIds };
}

async function addIssuesToCycle(projectId, cycleId, issueIds) {
  if (!issueIds.length) return null;
  const { json } = await api(`/api/v1/workspaces/${WORKSPACE}/projects/${projectId}/cycles/${cycleId}/cycle-issues/`, {
    method: "POST",
    body: { issues: issueIds },
  });
  return json;
}

async function main() {
  const { json: user } = await api("/api/v1/users/me/");
  const { project, created: projectCreated } = await findOrCreateProject();
  const projectId = project.id;
  await ensureProjectFeatures(projectId);
  const labels = await ensureLabels(projectId);
  const pagesCreated = await ensurePages(projectId);
  const { states, backlog, todo } = await getStates(projectId);
  if (!backlog || !todo) {
    throw new Error(`Could not find Backlog/Todo states. States: ${states.map((s) => s.name).join(", ")}`);
  }
  const { cycle, created: cycleCreated } = await ensureCycle(projectId, user.id);
  const work = await ensureWorkItems(projectId, labels.byName, todo, backlog, user.id);
  await addIssuesToCycle(projectId, cycle.id, work.committedIds);

  const finalItems = await pagedList(`/api/v1/workspaces/${WORKSPACE}/projects/${projectId}/work-items/`);
  const finalCycles = await pagedList(`/api/v1/workspaces/${WORKSPACE}/projects/${projectId}/cycles/`);
  const finalPages = await pagedList(`/api/v1/workspaces/${WORKSPACE}/projects/${projectId}/pages/`);
  const finalLabels = await pagedList(`/api/v1/workspaces/${WORKSPACE}/projects/${projectId}/labels/`);

  const summary = {
    user: { id: user.id, display_name: user.display_name, email: user.email },
    project: { id: projectId, name: project.name, identifier: project.identifier, created: projectCreated },
    cycle: { id: cycle.id, name: cycle.name, created: cycleCreated },
    created: {
      labels: labels.created.length,
      pages: pagesCreated.length,
      work_items: work.created.length,
    },
    reused: {
      work_items: work.reused.length,
    },
    committed_to_cycle: work.committedIds.length,
    totals: {
      labels: finalLabels.length,
      pages: finalPages.length,
      cycles: finalCycles.length,
      work_items: finalItems.length,
    },
    post_cutover_backlog_items: [
      "Monitor 7-day post-cutover GSC crawl errors against baseline",
      "Measure mobile p75 LCP for top 50 URLs",
    ],
  };
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((error) => {
  console.error(error.stack || error.message);
  process.exit(1);
});
