const fs = require("node:fs/promises");
const path = require("node:path");

const BASE_URL = "https://plane.167.86.81.161.nip.io";
const WORKSPACE = "geeksaroundglobe";
const PROJECT_ID = "e52eb01b-c97c-4e5b-a927-654b6789c5fe";
const CYCLE_ID = "c93758fc-7d69-4362-83d5-d8484743caed";
const OUT_DIR = path.resolve(__dirname, "../plane-snapshot");

const apiKey = process.env.PLANE_API_KEY;
if (!apiKey) {
  throw new Error("PLANE_API_KEY is required in the environment. Do not store it in this file.");
}

async function api(pathname) {
  const response = await fetch(`${BASE_URL}${pathname}`, {
    headers: { "X-API-Key": apiKey },
  });
  const text = await response.text();
  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!response.ok) {
    throw new Error(`GET ${pathname} failed ${response.status}: ${text}`);
  }
  return data;
}

async function writeJson(filename, data) {
  await fs.writeFile(path.join(OUT_DIR, filename), `${JSON.stringify(data, null, 2)}\n`);
}

function results(data) {
  return Array.isArray(data) ? data : data?.results ?? [];
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  const snapshot = {
    saved_at: new Date().toISOString(),
    base_url: BASE_URL,
    workspace_slug: WORKSPACE,
    project_id: PROJECT_ID,
    cycle_id: CYCLE_ID,
    note: "API key intentionally excluded. Use PLANE_API_KEY when refreshing this snapshot.",
  };

  const user = await api("/api/v1/users/me/");
  const projects = await api(`/api/v1/workspaces/${WORKSPACE}/projects/?per_page=100`);
  const project = await api(`/api/v1/workspaces/${WORKSPACE}/projects/${PROJECT_ID}/`);
  const pages = await api(`/api/v1/workspaces/${WORKSPACE}/projects/${PROJECT_ID}/pages/?per_page=100`);
  const labels = await api(`/api/v1/workspaces/${WORKSPACE}/projects/${PROJECT_ID}/labels/?per_page=100`);
  const states = await api(`/api/v1/workspaces/${WORKSPACE}/projects/${PROJECT_ID}/states/?per_page=100`);
  const cycles = await api(`/api/v1/workspaces/${WORKSPACE}/projects/${PROJECT_ID}/cycles/?per_page=100`);
  const workItems = await api(`/api/v1/workspaces/${WORKSPACE}/projects/${PROJECT_ID}/work-items/?per_page=100`);

  const pageList = results(pages);
  const labelList = results(labels);
  const cycleList = results(cycles);
  const workItemList = results(workItems);

  const summary = {
    ...snapshot,
    user: {
      id: user.id,
      display_name: user.display_name,
      email: user.email,
    },
    project: {
      id: project.id,
      name: project.name,
      identifier: project.identifier,
      description: project.description,
      url: `${BASE_URL}/${WORKSPACE}/projects/${PROJECT_ID}`,
      cycle_view: project.cycle_view,
      page_view: project.page_view,
      intake_view: project.intake_view,
      issue_views_view: project.issue_views_view,
      module_view: project.module_view,
    },
    counts: {
      pages: pageList.length,
      labels: labelList.length,
      cycles: cycleList.length,
      work_items: workItemList.length,
      sprint_01_items: cycleList.find((cycle) => cycle.id === CYCLE_ID)?.total_issues ?? null,
    },
    pages: pageList.map((page) => ({ id: page.id, name: page.name })),
    cycles: cycleList.map((cycle) => ({
      id: cycle.id,
      name: cycle.name,
      start_date: cycle.start_date,
      end_date: cycle.end_date,
      total_issues: cycle.total_issues,
    })),
    work_items: workItemList.map((item) => ({
      id: item.id,
      sequence_id: item.sequence_id,
      name: item.name,
      priority: item.priority,
      state: item.state,
      start_date: item.start_date,
      target_date: item.target_date,
    })),
  };

  await writeJson("snapshot-summary.json", summary);
  await writeJson("user.json", user);
  await writeJson("workspace-projects.json", projects);
  await writeJson("gag20-project.json", project);
  await writeJson("gag20-pages.json", pages);
  await writeJson("gag20-labels.json", labels);
  await writeJson("gag20-states.json", states);
  await writeJson("gag20-cycles.json", cycles);
  await writeJson("gag20-work-items.json", workItems);

  console.log(JSON.stringify(summary, null, 2));
}

main().catch((error) => {
  console.error(error.stack || error.message);
  process.exit(1);
});
