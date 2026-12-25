/**
 * HTML for the planning grids. Astro calls these functions at build time for the first view,
 * and client.ts calls them again after every change.
 */
import {
  absenceOn,
  dayLabel,
  dayLoad,
  days,
  HOLIDAY,
  hoursOnDay,
  type JobStatus,
  type Project,
  type ProjectJob,
  projects,
  SATURDAY,
  type SkillHours,
  skillHours,
  type TechnicianJob,
  TODAY,
  technicians,
  totalHours,
  workDays,
} from "./model";

export interface ProjectView {
  jobs: ProjectJob[];
  filter: string;
  activeProject: number;
}

export interface TechnicianView {
  jobs: TechnicianJob[];
  filter: string;
  skill: string;
  pill: "hours" | "start";
}

const statusLabels: Record<JobStatus, string> = {
  open: "Open",
  done: "Done",
  cancelled: "Cancelled",
};

const hiddenText = (text: string) => `<span class="sr-only">${text}</span>`;
const formatNumber = (value: number) => String(Math.round(value * 100) / 100);
const formatTime = (hours: number) => {
  const minutes = Math.round(hours * 60);
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
};
const matches = (filter: string, ...fields: string[]) =>
  fields.join(" ").toLowerCase().includes(filter.trim().toLowerCase());

const dayClass = (day: number) => {
  if (day === HOLIDAY) return "is-holiday";
  if (day === TODAY) return "is-today";
  return day >= SATURDAY ? "is-weekend" : "";
};

const dayHeadings = (indexes: number[]) =>
  indexes
    .map(
      (day) =>
        `<div class="plan-day ${dayClass(day)}">${days[day].name}<br>${days[day].date}</div>`,
    )
    .join("");

const hourCells = ({ budgeted, realised, planned, toPlan }: SkillHours) => {
  const percent = budgeted === 0 ? 0 : Math.round((realised / budgeted) * 100);
  return `<span>${formatNumber(budgeted)}</span><span>${formatNumber(realised)}</span><span>${percent}%</span><span>${formatNumber(planned)}</span><span class="${toPlan < 0 ? "is-negative" : ""}">${formatNumber(toPlan)}</span>`;
};

const projectJobButton = (job: ProjectJob, project: Project) => {
  const lines = (job.technicians.length > 0 ? job.technicians : [""])
    .map(
      (code) =>
        `<span class="plan-chip__line"><span>${`${code} ${job.skill}`.trim()}</span><span>${formatNumber(job.hours)}</span></span>`,
    )
    .join("");
  return `<button type="button" class="plan-chip is-${job.status}" data-job="${job.id}">${hiddenText(`${statusLabels[job.status]} job: `)}${lines}${hiddenText(`, ${project.name}, ${dayLabel(job.day)}`)}</button>`;
};

const projectRow = (project: Project, { jobs, activeProject }: ProjectView) => {
  const rows = skillHours(project, jobs);
  const skills = rows
    .map(
      (row) =>
        `<button type="button" class="plan-skills__row plan-skills__row--button" data-skill="${row.code}" data-project="${project.id}">${hiddenText("Plan ")}<span class="plan-skills__code">${row.code}</span>${hiddenText(` for ${project.name}. Hours: `)}${hourCells(row)}</button>`,
    )
    .join("");
  const cells = days
    .map((_, day) => {
      const buttons = jobs
        .filter((job) => job.project === project.id && job.day === day)
        .map((job) => projectJobButton(job, project))
        .join("");
      return `<div class="plan-cell ${dayClass(day)}" data-cell="${project.id}:${day}">${buttons}</div>`;
    })
    .join("");

  return `<div class="plan-row plan-row--project ${project.id === activeProject ? "is-active" : ""}" data-row="${project.id}">
<div class="plan-label"><span class="plan-avatar">${project.manager}</span><div><strong>${project.number}</strong><br>${project.name}<br><span class="plan-muted">${project.site}</span><br><span class="plan-status" style="border-color:${project.statusColor}">${project.status}</span></div></div>
<div class="plan-skills"><div class="plan-skills__row plan-skills__row--head"><span>Skill</span><abbr title="Budgeted hours">B</abbr><abbr title="Realised hours">R</abbr><abbr title="Realised, percent of budget">% R</abbr><abbr title="Planned hours">OP</abbr><abbr title="Hours still to plan">OTP</abbr></div>${skills}<div class="plan-skills__row plan-skills__row--total"><span>Total</span>${hourCells(totalHours(rows))}</div></div>
${cells}</div>`;
};

export const renderProjectGrid = (view: ProjectView) => {
  const visible = projects.filter(({ number, name, site, status }) =>
    matches(view.filter, number, name, site, status),
  );
  const visibleJobs = view.jobs.filter((job) => visible.some(({ id }) => id === job.project));
  const totals = days
    .map((_, day) => {
      const hours = hoursOnDay(visibleJobs, day)
        .map(
          ([skill, value]) =>
            `<span class="plan-total"><span>${skill}</span><span>${formatNumber(value)}</span></span>`,
        )
        .join("");
      return `<div class="plan-cell plan-cell--total">${hours}</div>`;
    })
    .join("");

  return `<div class="plan-row plan-row--project plan-row--head"><div class="plan-label">Projects</div><div class="plan-skills plan-day"><strong>Skills</strong><br><span class="plan-muted">Drag one to a day to plan it</span></div>${dayHeadings(days.map((_, day) => day))}</div>
${visible.map((project) => projectRow(project, view)).join("") || '<p class="plan-empty">No projects match that filter.</p>'}
<div class="plan-row plan-row--project plan-row--total"><div class="plan-label">Hours per day</div><div class="plan-skills"></div>${totals}</div>`;
};

const technicianJobButton = (job: TechnicianJob, pill: TechnicianView["pill"]) =>
  `<button type="button" class="plan-card is-${job.status}" data-job="${job.id}">${hiddenText(`${statusLabels[job.status]} job: `)}<span class="plan-card__status"></span><span class="plan-card__number">${job.number}</span><span class="plan-card__pill">${pill === "start" ? job.start : formatTime(job.hours)}</span><span class="plan-card__line">${job.site}</span><span class="plan-card__line"><strong>${job.skill}</strong> ${job.description}</span></button>`;

const isVisible = (job: TechnicianJob, view: TechnicianView) =>
  (view.skill === "All" || job.skill === view.skill) &&
  (job.technician === null || matches(view.filter, job.number, job.site, job.description));

export const renderTechnicianGrid = (view: TechnicianView) => {
  const rows = technicians
    .map((technician) => {
      const cells = workDays
        .map((day) => {
          const jobs = view.jobs.filter(
            (job) => job.technician === technician.code && job.day === day,
          );
          const absence = absenceOn(technician, day);
          const load = dayLoad(technician, view.jobs, day);
          const loadBar =
            load.hours > 0
              ? `<span class="plan-load is-${load.level}"><span class="plan-load__fill" style="width:${load.percent}%"></span></span><span>${formatNumber(load.hours)}h / ${load.capacity}h</span>`
              : "";
          return `<div class="plan-cell plan-cell--technician ${absence ? `is-${absence.toLowerCase()}` : ""}" data-cell="${technician.code}:${day}">${jobs
            .filter((job) => isVisible(job, view))
            .map((job) => technicianJobButton(job, view.pill))
            .join(
              "",
            )}<div class="plan-cell__foot">${absence ? `<span class="plan-absence">${absence}</span>` : ""}${loadBar}</div></div>`;
        })
        .join("");
      return `<div class="plan-row plan-row--technician"><div class="plan-label"><span class="plan-avatar">${technician.code}</span><div><strong>${technician.name}</strong><br><span class="plan-team">${technician.team}</span><br><span class="plan-muted">${technician.skills}</span></div></div>${cells}</div>`;
    })
    .join("");

  return `<div class="plan-row plan-row--technician plan-row--head"><div class="plan-label">Technicians</div>${dayHeadings(workDays)}</div>${rows}`;
};

export const renderUnassigned = (view: TechnicianView) => {
  const jobs = view.jobs.filter((job) => job.technician === null && isVisible(job, view));
  const hours = jobs.reduce((total, job) => total + job.hours, 0);
  return `<strong>Unassigned jobs</strong><p class="plan-muted">${jobs.length} ${jobs.length === 1 ? "job" : "jobs"}, ${formatTime(hours)} hours</p>${jobs.map((job) => technicianJobButton(job, view.pill)).join("")}`;
};
