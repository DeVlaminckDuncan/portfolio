import { type BoardItem, setUpBoard } from "./board";
import {
  allDays,
  canPlanJobOn,
  initialProjectJobs,
  initialTechnicianJobs,
  lockedMessage,
  type MoveResult,
  moveProjectJob,
  moveTechnicianJob,
  type PlanningCopy,
  planSkill,
  projects,
  TODAY,
  technicians,
  workDays,
} from "./model";
import {
  type ProjectView,
  renderProjectGrid,
  renderTechnicianGrid,
  renderUnassigned,
  type TechnicianView,
} from "./render";

const required = <Type extends HTMLElement>(root: ParentNode, selector: string): Type => {
  const element = root.querySelector<Type>(selector);
  if (!element) throw new Error(`Planning demo is missing ${selector}`);
  return element;
};

/** Pressed state for a group of buttons where one is always on. */
const setUpChoice = (root: HTMLElement, name: string, onChoose: (value: string) => void) => {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>(`[data-${name}]`)];
  for (const button of buttons) {
    button.addEventListener("click", () => {
      for (const other of buttons) other.setAttribute("aria-pressed", String(other === button));
      onChoose(button.getAttribute(`data-${name}`) ?? "");
    });
  }
};

/** On a phone, start at today. Otherwise the first days with jobs are outside the screen. */
const showToday = (grid: HTMLElement) => {
  const today = grid.querySelector<HTMLElement>(".is-today");
  const label = grid.querySelector<HTMLElement>(".plan-label");
  if (!today || !label || !matchMedia("(max-width: 40rem)").matches) return;
  grid.scrollLeft = today.offsetLeft - label.offsetWidth;
};

const setUpProjectPlanning = (root: HTMLElement, copy: PlanningCopy) => {
  const view: ProjectView = { copy, jobs: initialProjectJobs, filter: "", activeProject: 2 };
  const grid = required(root, "[data-grid]");
  const note = required(root, "[data-note]");
  const findJob = (id: string) => view.jobs.find((job) => job.id === id);
  const render = () => {
    grid.innerHTML = renderProjectGrid(view);
  };

  required<HTMLInputElement>(root, "[data-filter]").addEventListener("input", (event) => {
    view.filter = (event.target as HTMLInputElement).value;
    render();
  });

  setUpBoard({
    root: required(root, "[data-board]"),
    copy,
    announce: (message) => {
      note.textContent = message;
    },
    locked: (item) => {
      const job = item.kind === "job" ? findJob(item.id) : undefined;
      return job ? lockedMessage(copy, job) : null;
    },
    blockedRows: (item: BoardItem) => {
      const job = item.kind === "job" ? findJob(item.id) : undefined;
      return projects
        .filter(({ id }) =>
          item.kind === "skill" ? id !== item.projectId : job && !canPlanJobOn(job, id),
        )
        .map(({ id }) => String(id));
    },
    drop: (item, cell) => {
      const [projectId, day] = cell.split(":").map(Number);
      const result =
        item.kind === "skill"
          ? planSkill(copy, view.jobs, item.code, item.projectId, projectId, day)
          : moveProjectJob(copy, view.jobs, item.id, projectId, day);
      if (result.jobs !== view.jobs) view.activeProject = projectId;
      view.jobs = result.jobs;
      note.textContent = result.message;
      render();
    },
    neighbour: (jobId, rows, columns) => {
      const job = findJob(jobId);
      if (!job) return null;
      const project = projects[projects.findIndex(({ id }) => id === job.project) + rows];
      const day = job.day + columns;
      return project && day in allDays ? `${project.id}:${day}` : null;
    },
  });
};

const setUpJobPlanning = (root: HTMLElement, copy: PlanningCopy) => {
  const view: TechnicianView = {
    copy,
    jobs: initialTechnicianJobs,
    filter: "",
    skill: "All",
    pill: "hours",
  };
  const grid = required(root, "[data-grid]");
  const unassigned = required(root, "[data-unassigned]");
  const note = required(root, "[data-note]");
  const findJob = (id: string) => view.jobs.find((job) => job.id === id);
  const render = () => {
    grid.innerHTML = renderTechnicianGrid(view);
    unassigned.innerHTML = renderUnassigned(view);
  };

  required<HTMLInputElement>(root, "[data-filter]").addEventListener("input", (event) => {
    view.filter = (event.target as HTMLInputElement).value;
    render();
  });
  setUpChoice(root, "skill-filter", (skill) => {
    view.skill = skill;
    render();
  });
  setUpChoice(root, "pill", (pill) => {
    view.pill = pill === "start" ? "start" : "hours";
    render();
  });

  setUpBoard({
    root: required(root, "[data-board]"),
    copy,
    announce: (message) => {
      note.textContent = message;
    },
    locked: (item) => {
      const job = item.kind === "job" ? findJob(item.id) : undefined;
      return job ? lockedMessage(copy, job) : null;
    },
    drop: (item, cell) => {
      if (item.kind !== "job") return;
      const [technician, day] = cell.split(":");
      const result: MoveResult<TechnicianView["jobs"][number]> = moveTechnicianJob(
        copy,
        view.jobs,
        item.id,
        technician === "unassigned" ? null : technician,
        Number(day),
      );
      view.jobs = result.jobs;
      note.textContent = result.message;
      render();
    },
    neighbour: (jobId, rows, columns) => {
      const job = findJob(jobId);
      if (!job) return null;
      if (job.technician === null) return `${technicians[0].code}:${TODAY}`;
      const technician =
        technicians[technicians.findIndex(({ code }) => code === job.technician) + rows];
      const day = job.day + columns;
      return technician && workDays.includes(day) ? `${technician.code}:${day}` : null;
    },
  });
};

const projectPlanning = document.querySelector<HTMLElement>("[data-demo='project-planning']");
const jobPlanning = document.querySelector<HTMLElement>("[data-demo='job-planning']");
const copyElement = document.querySelector("[data-planning-copy]");
if (projectPlanning && jobPlanning && copyElement) {
  const copy: PlanningCopy = JSON.parse(copyElement.textContent ?? "");
  setUpProjectPlanning(projectPlanning, copy);
  setUpJobPlanning(jobPlanning, copy);
  for (const root of [projectPlanning, jobPlanning]) showToday(required(root, "[data-grid]"));
}
