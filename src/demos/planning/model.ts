/**
 * Data and rules for the two planning demos. Everything here is made up.
 * The rules follow the real Optimus planning screens in a much smaller form.
 * The words are in `src/i18n/`, and the page passes them in as `PlanningCopy`.
 */
import type { Copy } from "../../i18n";

export type PlanningCopy = Copy["planning"];

export type JobStatus = "open" | "done" | "cancelled";

export interface Project {
  id: number;
  number: string;
  key: keyof PlanningCopy["projects"];
  manager: string;
  status: keyof PlanningCopy["projectStatus"];
  statusColor: string;
  skills: { code: string; budgeted: number; realised: number }[];
}

export interface ProjectJob {
  id: string;
  project: number;
  /** Index in `days`. 0 means planned for the week, without a day. */
  day: number;
  skill: string;
  technicians: string[];
  hours: number;
  status: JobStatus;
}

export type Absence = keyof PlanningCopy["absences"];

export interface Technician {
  code: string;
  name: string;
  team: keyof PlanningCopy["teams"];
  skills: string;
  absences?: Record<number, Exclude<Absence, "holiday">>;
}

export interface TechnicianJob {
  id: string;
  number: string;
  /** Technician code, or null while the job is unassigned. */
  technician: string | null;
  day: number;
  hours: number;
  start: string;
  skill: string;
  project: Project["key"];
  task: keyof PlanningCopy["tasks"];
  status: JobStatus;
}

export interface MoveResult<Job> {
  jobs: Job[];
  message: string;
}

export const HOLIDAY = 1;
export const TODAY = 2;
export const SATURDAY = 6;
const FULL_DAY = 8;

/** Monday to Sunday. Index 0 is for jobs without a day. */
const days: { name: keyof PlanningCopy["dayNames"]; date?: string }[] = [
  { name: "none" },
  { name: "mon", date: "29/03" },
  { name: "tue", date: "30/03" },
  { name: "wed", date: "31/03" },
  { name: "thu", date: "01/04" },
  { name: "fri", date: "02/04" },
  { name: "sat", date: "03/04" },
  { name: "sun", date: "04/04" },
];

export const allDays = days.map((_, day) => day);
export const workDays = [1, 2, 3, 4, 5];

export const projects: Project[] = [
  {
    id: 1,
    number: "27014",
    key: "school",
    manager: "IMA",
    status: "inProgress",
    statusColor: "#547f96",
    skills: [
      { code: "ELE", budgeted: 240, realised: 96 },
      { code: "HVAC", budgeted: 80, realised: 12 },
    ],
  },
  {
    id: 2,
    number: "27021",
    key: "clinic",
    manager: "RDW",
    status: "inProgress",
    statusColor: "#547f96",
    skills: [
      { code: "HVAC", budgeted: 180, realised: 141.5 },
      { code: "SAN", budgeted: 24, realised: 30 },
    ],
  },
  {
    id: 3,
    number: "27030",
    key: "depot",
    manager: "IMA",
    status: "toPlan",
    statusColor: "#7bb5d5",
    skills: [
      { code: "ELE", budgeted: 60, realised: 0 },
      { code: "SAN", budgeted: 48, realised: 8 },
    ],
  },
  {
    id: 4,
    number: "27033",
    key: "apartments",
    manager: "RDW",
    status: "planned",
    statusColor: "#f2c230",
    skills: [{ code: "ELE", budgeted: 96, realised: 0 }],
  },
];

const projectJob = (
  id: string,
  project: number,
  day: number,
  skill: string,
  technicians: string[],
  hours: number,
  status: JobStatus = "open",
): ProjectJob => ({ id, project, day, skill, technicians, hours, status });

export const initialProjectJobs: ProjectJob[] = [
  projectJob("c1", 1, 2, "ELE", ["LPE", "TVA"], 8, "done"),
  projectJob("c2", 1, 3, "ELE", ["LPE", "TVA"], 8),
  projectJob("c3", 1, 5, "HVAC", ["NCL"], 6),
  projectJob("c4", 2, 2, "HVAC", ["NCL", "KHA"], 7.5, "done"),
  projectJob("c5", 2, 4, "HVAC", ["NCL", "KHA", "SDU"], 8),
  projectJob("c6", 2, 0, "SAN", ["SDU"], 4),
  projectJob("c7", 3, 3, "SAN", ["SDU"], 8),
  projectJob("c8", 3, 4, "ELE", ["TVA"], 4),
  projectJob("c9", 4, 3, "ELE", ["LPE"], 4, "cancelled"),
  projectJob("c10", 4, 5, "ELE", ["LPE", "TVA"], 8),
];

export const technicians: Technician[] = [
  { code: "LPE", name: "Lotte Peeters", team: "east", skills: "ELE" },
  {
    code: "TVA",
    name: "Tomas Vael",
    team: "east",
    skills: "ELE",
    absences: { 5: "training" },
  },
  { code: "NCL", name: "Nora Claes", team: "air", skills: "HVAC" },
  {
    code: "KHA",
    name: "Karim Haddad",
    team: "air",
    skills: "HVAC, SAN",
    absences: { 3: "leave", 4: "leave" },
  },
  { code: "SDU", name: "Sam Dubois", team: "water", skills: "SAN" },
];

const technicianJob = (
  id: string,
  number: string,
  technician: string | null,
  day: number,
  hours: number,
  start: string,
  skill: string,
  project: TechnicianJob["project"],
  task: TechnicianJob["task"],
  status: JobStatus = "open",
): TechnicianJob => ({
  id,
  number,
  technician,
  day,
  hours,
  start,
  skill,
  project,
  task,
  status,
});

export const initialTechnicianJobs: TechnicianJob[] = [
  technicianJob("j1", "PRO104", "LPE", 2, 8, "07:30", "ELE", "school", "mainBoard", "done"),
  technicianJob("j2", "PRO104", "LPE", 3, 8, "07:30", "ELE", "school", "lighting"),
  technicianJob("j3", "HEL212", "TVA", 2, 2.5, "08:00", "ELE", "apartments", "doorEntry", "done"),
  technicianJob("j4", "PRO118", "TVA", 4, 4, "13:00", "ELE", "depot", "chargingPoints"),
  technicianJob("j5", "PRO111", "NCL", 2, 7.5, "08:00", "HVAC", "clinic", "airUnit", "done"),
  technicianJob("j6", "PRO111", "NCL", 4, 6, "08:00", "HVAC", "clinic", "ductwork"),
  technicianJob("j7", "PPM045", "NCL", 4, 3.5, "14:00", "HVAC", "school", "yearlyService"),
  technicianJob("j8", "HEL209", "KHA", 2, 3, "09:00", "SAN", "apartments", "boiler", "cancelled"),
  technicianJob("j9", "PRO118", "SDU", 3, 5, "08:00", "SAN", "depot", "pipes"),
  technicianJob("j10", "HEL215", null, 0, 2, "09:00", "SAN", "apartments", "valve"),
  technicianJob("j11", "PPM051", null, 0, 3, "10:00", "HVAC", "depot", "filters"),
  technicianJob("j12", "PRO122", null, 0, 8, "07:30", "ELE", "apartments", "meterCabinet"),
  technicianJob("j13", "HEL218", null, 0, 1.5, "15:00", "ELE", "clinic", "emergencyLight"),
];

/** Fill in the words in braces, such as `{project}`. */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, name) => String(values[name]));

export const dayParts = (copy: PlanningCopy, day: number) => [
  copy.dayNames[days[day].name],
  days[day].date ?? copy.week,
];

export const dayLabel = (copy: PlanningCopy, day: number) =>
  day === 0 ? copy.noDayYet : dayParts(copy, day).join(" ");

const findById = <Item extends { id: string | number }>(items: Item[], id: Item["id"]): Item => {
  const item = items.find((candidate) => candidate.id === id);
  if (!item) throw new Error(`Unknown id: ${id}`);
  return item;
};

/** Why a job can't move, or null when it can. */
export const lockedMessage = (copy: PlanningCopy, job: { status: JobStatus }) =>
  job.status === "open" ? null : copy.locked[job.status];

const projectHasSkill = (projectId: number, skill: string) =>
  findById(projects, projectId).skills.some(({ code }) => code === skill);

export const canPlanJobOn = (job: ProjectJob, projectId: number) =>
  projectHasSkill(projectId, job.skill);

export const moveProjectJob = (
  copy: PlanningCopy,
  jobs: ProjectJob[],
  jobId: string,
  projectId: number,
  day: number,
): MoveResult<ProjectJob> => {
  const job = findById(jobs, jobId);
  const project = copy.projects[findById(projects, projectId).key].name;
  const locked = lockedMessage(copy, job);

  if (locked) return { jobs, message: locked };
  if (!canPlanJobOn(job, projectId)) {
    return {
      jobs,
      message: fill(copy.noSkillOnProject, { project, skill: job.skill }),
    };
  }

  return {
    jobs: jobs.map((other) => (other === job ? { ...job, project: projectId, day } : other)),
    message: fill(copy.moved, { skill: job.skill, project, day: dayLabel(copy, day) }),
  };
};

export const planSkill = (
  copy: PlanningCopy,
  jobs: ProjectJob[],
  skill: string,
  ownProjectId: number,
  projectId: number,
  day: number,
): MoveResult<ProjectJob> => {
  if (ownProjectId !== projectId) {
    return { jobs, message: copy.otherProject };
  }

  const project = copy.projects[findById(projects, projectId).key].name;
  return {
    jobs: [...jobs, projectJob(`c${jobs.length + 1}`, projectId, day, skill, [], FULL_DAY)],
    message: fill(copy.added, { hours: FULL_DAY, skill, project, day: dayLabel(copy, day) }),
  };
};

export const moveTechnicianJob = (
  copy: PlanningCopy,
  jobs: TechnicianJob[],
  jobId: string,
  technicianCode: string | null,
  day: number,
): MoveResult<TechnicianJob> => {
  const job = findById(jobs, jobId);
  const locked = lockedMessage(copy, job);
  if (locked) return { jobs, message: locked };

  const moved = jobs.map((other) =>
    other === job ? { ...job, technician: technicianCode, day } : other,
  );
  const technician = technicians.find(({ code }) => code === technicianCode);
  if (!technician) return { jobs: moved, message: fill(copy.unassigned, { job: job.number }) };

  const absence = absenceOn(technician, day);
  return {
    jobs: moved,
    message: fill(copy.assigned, {
      job: job.number,
      technician: technician.name,
      day: dayLabel(copy, day),
      warning: absence ? copy.absences[absence].warning : "",
    }),
  };
};

export const absenceOn = (technician: Technician, day: number): Absence | undefined =>
  day === HOLIDAY ? "holiday" : technician.absences?.[day];

const personHours = (job: ProjectJob) => job.hours * Math.max(1, job.technicians.length);

export interface SkillHours {
  budgeted: number;
  realised: number;
  planned: number;
  toPlan: number;
}

const withToPlan = (hours: Omit<SkillHours, "toPlan">): SkillHours => ({
  ...hours,
  toPlan: hours.budgeted - hours.realised - hours.planned,
});

export const skillHours = (project: Project, jobs: ProjectJob[]) =>
  project.skills.map(({ code, budgeted, realised }) => ({
    code,
    ...withToPlan({
      budgeted,
      realised,
      planned: jobs
        .filter((job) => job.project === project.id && job.skill === code && job.status === "open")
        .reduce((total, job) => total + personHours(job), 0),
    }),
  }));

export const totalHours = (rows: SkillHours[]) =>
  withToPlan({
    budgeted: rows.reduce((total, row) => total + row.budgeted, 0),
    realised: rows.reduce((total, row) => total + row.realised, 0),
    planned: rows.reduce((total, row) => total + row.planned, 0),
  });

/** Hours per skill on one day, without cancelled jobs. */
export const hoursOnDay = (jobs: ProjectJob[], day: number) => {
  const hours = new Map<string, number>();
  for (const job of jobs) {
    if (job.day !== day || job.status === "cancelled") continue;
    hours.set(job.skill, (hours.get(job.skill) ?? 0) + personHours(job));
  }
  return [...hours].sort(([a], [b]) => a.localeCompare(b));
};

export const dayLoad = (technician: Technician, jobs: TechnicianJob[], day: number) => {
  const hours = jobs
    .filter((job) => job.technician === technician.code && job.day === day)
    .filter((job) => job.status !== "cancelled")
    .reduce((total, job) => total + job.hours, 0);
  const capacity = absenceOn(technician, day) ? 0 : FULL_DAY;
  const level = hours > capacity ? "over" : hours >= FULL_DAY * 0.75 ? "full" : "free";
  const percent = capacity === 0 ? 100 : Math.min(100, (hours / capacity) * 100);

  return { hours, capacity, level, percent };
};
