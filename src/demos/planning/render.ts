/**
 * HTML for the planning grids. Astro calls these functions at build time for the first view,
 * and client.ts calls them again after every change.
 */
import {
  absenceOn,
  allDays,
  dayLabel,
  dayLoad,
  dayParts,
  fill,
  HOLIDAY,
  hoursOnDay,
  type PlanningCopy,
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
  copy: PlanningCopy;
  jobs: ProjectJob[];
  filter: string;
  activeProject: number;
}

export interface TechnicianView {
  copy: PlanningCopy;
  jobs: TechnicianJob[];
  filter: string;
  skill: string;
  pill: "hours" | "start";
}

const hiddenText = (text: string) => `<span class="sr-only">${text}</span>`;
const formatNumber = (copy: PlanningCopy, value: number) =>
  String(Math.round(value * 100) / 100).replace(".", copy.decimalSeparator);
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

const dayHeadings = (copy: PlanningCopy, indexes: number[]) =>
  indexes
    .map((day) => {
      const lines = [...dayParts(copy, day)];
      if (day === HOLIDAY) lines.push(copy.absences.holiday.label);
      return `<div class="plan-day ${dayClass(day)}">${lines.join("<br>")}</div>`;
    })
    .join("");

const hourCells = (copy: PlanningCopy, { budgeted, realised, planned, toPlan }: SkillHours) => {
  const format = (value: number) => formatNumber(copy, value);
  const percent = budgeted === 0 ? 0 : Math.round((realised / budgeted) * 100);
  return `<span>${format(budgeted)}</span><span>${format(realised)}</span><span>${percent}%</span><span>${format(planned)}</span><span class="${toPlan < 0 ? "is-negative" : ""}">${format(toPlan)}</span>`;
};

const projectJobButton = (copy: PlanningCopy, job: ProjectJob, project: Project) => {
  const lines = (job.technicians.length > 0 ? job.technicians : [""])
    .map(
      (code) =>
        `<span class="plan-chip__line"><span>${`${code} ${job.skill}`.trim()}</span><span>${formatNumber(copy, job.hours)}</span></span>`,
    )
    .join("");
  return `<button type="button" class="plan-chip is-${job.status}" data-job="${job.id}">${hiddenText(`${copy.jobLabel[job.status]}: `)}${lines}${hiddenText(`, ${copy.projects[project.key].name}, ${dayLabel(copy, job.day)}`)}</button>`;
};

const projectRow = (project: Project, { copy, jobs, activeProject }: ProjectView) => {
  const { name, site } = copy.projects[project.key];
  const { columns } = copy;
  const rows = skillHours(project, jobs);
  const skills = rows
    .map(
      (row) =>
        `<button type="button" class="plan-skills__row plan-skills__row--button" data-skill="${row.code}" data-project="${project.id}">${hiddenText(copy.planSkillBefore)}<span class="plan-skills__code">${row.code}</span>${hiddenText(fill(copy.planSkillAfter, { project: name }))}${hourCells(copy, row)}</button>`,
    )
    .join("");
  const cells = allDays
    .map((day) => {
      const buttons = jobs
        .filter((job) => job.project === project.id && job.day === day)
        .map((job) => projectJobButton(copy, job, project))
        .join("");
      return `<div class="plan-cell ${dayClass(day)}" data-cell="${project.id}:${day}">${buttons}</div>`;
    })
    .join("");

  return `<div class="plan-row plan-row--project ${project.id === activeProject ? "is-active" : ""}" data-row="${project.id}">
<div class="plan-label"><span class="plan-avatar">${project.manager}</span><div><strong>${project.number}</strong><br>${name}<br><span class="plan-muted">${site}</span><br><span class="plan-status" style="border-color:${project.statusColor}">${copy.projectStatus[project.status]}</span></div></div>
<div class="plan-skills"><div class="plan-skills__row plan-skills__row--head"><span>${copy.skill}</span>${[columns.budgeted, columns.realised, columns.percent, columns.planned, columns.toPlan].map(({ short, long }) => `<abbr title="${long}">${short}</abbr>`).join("")}</div>${skills}<div class="plan-skills__row plan-skills__row--total"><span>${copy.total}</span>${hourCells(copy, totalHours(rows))}</div></div>
${cells}</div>`;
};

export const renderProjectGrid = (view: ProjectView) => {
  const { copy } = view;
  const visible = projects.filter(({ number, key, status }) => {
    const { name, site } = copy.projects[key];
    return matches(view.filter, number, name, site, copy.projectStatus[status]);
  });
  const visibleJobs = view.jobs.filter((job) => visible.some(({ id }) => id === job.project));
  const totals = allDays
    .map((day) => {
      const hours = hoursOnDay(visibleJobs, day)
        .map(
          ([skill, value]) =>
            `<span class="plan-total"><span>${skill}</span><span>${formatNumber(copy, value)}</span></span>`,
        )
        .join("");
      return `<div class="plan-cell plan-cell--total">${hours}</div>`;
    })
    .join("");

  return `<div class="plan-row plan-row--project plan-row--head"><div class="plan-label">${copy.projectsHeading}</div><div class="plan-skills plan-day"><strong>${copy.skillsHeading}</strong><br><span class="plan-muted">${copy.skillsHint}</span></div>${dayHeadings(copy, allDays)}</div>
${visible.map((project) => projectRow(project, view)).join("") || `<p class="plan-empty">${copy.noProjects}</p>`}
<div class="plan-row plan-row--project plan-row--total"><div class="plan-label">${copy.hoursPerDay}</div><div class="plan-skills"></div>${totals}</div>`;
};

const technicianJobButton = (job: TechnicianJob, { copy, pill }: TechnicianView) =>
  `<button type="button" class="plan-card is-${job.status}" data-job="${job.id}">${hiddenText(`${copy.jobLabel[job.status]}: `)}<span class="plan-card__status"></span><span class="plan-card__number">${job.number}</span><span class="plan-card__pill">${pill === "start" ? job.start : formatTime(job.hours)}</span><span class="plan-card__line">${copy.projects[job.project].name}</span><span class="plan-card__line"><strong>${job.skill}</strong> ${copy.tasks[job.task]}</span></button>`;

const isVisible = (job: TechnicianJob, view: TechnicianView) =>
  (view.skill === "All" || job.skill === view.skill) &&
  (job.technician === null ||
    matches(
      view.filter,
      job.number,
      view.copy.projects[job.project].name,
      view.copy.tasks[job.task],
    ));

export const renderTechnicianGrid = (view: TechnicianView) => {
  const { copy } = view;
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
              ? `<span class="plan-load is-${load.level}"><span class="plan-load__fill" style="width:${load.percent}%"></span></span><span>${formatNumber(copy, load.hours)}${copy.hourUnit} / ${load.capacity}${copy.hourUnit}</span>`
              : "";
          return `<div class="plan-cell plan-cell--technician ${absence ? `is-${absence}` : ""}" data-cell="${technician.code}:${day}">${jobs
            .filter((job) => isVisible(job, view))
            .map((job) => technicianJobButton(job, view))
            .join(
              "",
            )}<div class="plan-cell__foot">${absence ? `<span class="plan-absence">${copy.absences[absence].label}</span>` : ""}${loadBar}</div></div>`;
        })
        .join("");
      return `<div class="plan-row plan-row--technician"><div class="plan-label"><span class="plan-avatar">${technician.code}</span><div><strong>${technician.name}</strong><br><span class="plan-team">${copy.teams[technician.team]}</span><br><span class="plan-muted">${technician.skills}</span></div></div>${cells}</div>`;
    })
    .join("");

  return `<div class="plan-row plan-row--technician plan-row--head"><div class="plan-label">${copy.techniciansHeading}</div>${dayHeadings(copy, workDays)}</div>${rows}`;
};

export const renderUnassigned = (view: TechnicianView) => {
  const { copy } = view;
  const jobs = view.jobs.filter((job) => job.technician === null && isVisible(job, view));
  const hours = jobs.reduce((total, job) => total + job.hours, 0);
  const count = fill(jobs.length === 1 ? copy.unassignedOne : copy.unassignedMany, {
    count: jobs.length,
    time: formatTime(hours),
  });
  return `<strong>${copy.unassignedHeading}</strong><p class="plan-muted">${count}</p>${jobs.map((job) => technicianJobButton(job, view)).join("")}`;
};
