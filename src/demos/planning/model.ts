/**
 * Data and rules for the two planning demos. Everything here is made up.
 * The rules follow the real Optimus planning screens in a much smaller form.
 */

export type JobStatus = "open" | "done" | "cancelled";

export interface Project {
  id: number;
  number: string;
  name: string;
  site: string;
  manager: string;
  status: string;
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

export interface Technician {
  code: string;
  name: string;
  team: string;
  skills: string;
  absences?: Record<number, "Leave" | "Training">;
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
  site: string;
  description: string;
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

export const days = [
  { name: "No day", date: "Week 13" },
  { name: "Mon", date: "29/03" },
  { name: "Tue", date: "30/03" },
  { name: "Wed", date: "31/03" },
  { name: "Thu", date: "01/04" },
  { name: "Fri", date: "02/04" },
  { name: "Sat", date: "03/04" },
  { name: "Sun", date: "04/04" },
];

export const workDays = [1, 2, 3, 4, 5];

export const projects: Project[] = [
  {
    id: 1,
    number: "27014",
    name: "Harbour School",
    site: "New east wing",
    manager: "IMA",
    status: "In progress",
    statusColor: "#547f96",
    skills: [
      { code: "ELE", budgeted: 240, realised: 96 },
      { code: "HVAC", budgeted: 80, realised: 12 },
    ],
  },
  {
    id: 2,
    number: "27021",
    name: "Linden Clinic",
    site: "Ventilation",
    manager: "RDW",
    status: "In progress",
    statusColor: "#547f96",
    skills: [
      { code: "HVAC", budgeted: 180, realised: 141.5 },
      { code: "SAN", budgeted: 24, realised: 30 },
    ],
  },
  {
    id: 3,
    number: "27030",
    name: "North Depot",
    site: "Offices, ground floor",
    manager: "IMA",
    status: "To plan",
    statusColor: "#7bb5d5",
    skills: [
      { code: "ELE", budgeted: 60, realised: 0 },
      { code: "SAN", budgeted: 48, realised: 8 },
    ],
  },
  {
    id: 4,
    number: "27033",
    name: "Mill Apartments",
    site: "Meter cabinets",
    manager: "RDW",
    status: "Planned",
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
  { code: "LPE", name: "Lotte Peeters", team: "Team East", skills: "ELE" },
  {
    code: "TVA",
    name: "Tomas Vael",
    team: "Team East",
    skills: "ELE",
    absences: { 5: "Training" },
  },
  { code: "NCL", name: "Nora Claes", team: "Team Air", skills: "HVAC" },
  {
    code: "KHA",
    name: "Karim Haddad",
    team: "Team Air",
    skills: "HVAC, SAN",
    absences: { 3: "Leave", 4: "Leave" },
  },
  { code: "SDU", name: "Sam Dubois", team: "Team Water", skills: "SAN" },
];

const technicianJob = (
  id: string,
  number: string,
  technician: string | null,
  day: number,
  hours: number,
  start: string,
  skill: string,
  site: string,
  description: string,
  status: JobStatus = "open",
): TechnicianJob => ({
  id,
  number,
  technician,
  day,
  hours,
  start,
  skill,
  site,
  description,
  status,
});

export const initialTechnicianJobs: TechnicianJob[] = [
  technicianJob(
    "j1",
    "PRO104",
    "LPE",
    2,
    8,
    "07:30",
    "ELE",
    "Harbour School",
    "Main board",
    "done",
  ),
  technicianJob("j2", "PRO104", "LPE", 3, 8, "07:30", "ELE", "Harbour School", "Lighting, floor 1"),
  technicianJob(
    "j3",
    "HEL212",
    "TVA",
    2,
    2.5,
    "08:00",
    "ELE",
    "Mill Apartments",
    "Door entry fault",
    "done",
  ),
  technicianJob("j4", "PRO118", "TVA", 4, 4, "13:00", "ELE", "North Depot", "Charging points"),
  technicianJob(
    "j5",
    "PRO111",
    "NCL",
    2,
    7.5,
    "08:00",
    "HVAC",
    "Linden Clinic",
    "Air handling unit",
    "done",
  ),
  technicianJob("j6", "PRO111", "NCL", 4, 6, "08:00", "HVAC", "Linden Clinic", "Ductwork"),
  technicianJob("j7", "PPM045", "NCL", 4, 3.5, "14:00", "HVAC", "Harbour School", "Yearly service"),
  technicianJob(
    "j8",
    "HEL209",
    "KHA",
    2,
    3,
    "09:00",
    "SAN",
    "Mill Apartments",
    "Boiler check",
    "cancelled",
  ),
  technicianJob("j9", "PRO118", "SDU", 3, 5, "08:00", "SAN", "North Depot", "Washroom pipes"),
  technicianJob("j10", "HEL215", null, 0, 2, "09:00", "SAN", "Mill Apartments", "Leaking valve"),
  technicianJob("j11", "PPM051", null, 0, 3, "10:00", "HVAC", "North Depot", "Filter change"),
  technicianJob(
    "j12",
    "PRO122",
    null,
    0,
    8,
    "07:30",
    "ELE",
    "Mill Apartments",
    "New meter cabinet",
  ),
  technicianJob("j13", "HEL218", null, 0, 1.5, "15:00", "ELE", "Linden Clinic", "Emergency light"),
];

export const dayLabel = (day: number) =>
  day === 0 ? "week 13, no day yet" : `${days[day].name} ${days[day].date}`;

const findById = <Item extends { id: string | number }>(items: Item[], id: Item["id"]): Item => {
  const item = items.find((candidate) => candidate.id === id);
  if (!item) throw new Error(`Unknown id: ${id}`);
  return item;
};

/** Why a job can't move, or null when it can. */
export const lockedMessage = (job: { status: JobStatus }) =>
  job.status === "open" ? null : `That job is ${job.status}, so it stays where it is.`;

const projectHasSkill = (projectId: number, skill: string) =>
  findById(projects, projectId).skills.some(({ code }) => code === skill);

export const canPlanJobOn = (job: ProjectJob, projectId: number) =>
  projectHasSkill(projectId, job.skill);

export const moveProjectJob = (
  jobs: ProjectJob[],
  jobId: string,
  projectId: number,
  day: number,
): MoveResult<ProjectJob> => {
  const job = findById(jobs, jobId);
  const project = findById(projects, projectId);
  const locked = lockedMessage(job);

  if (locked) return { jobs, message: locked };
  if (!canPlanJobOn(job, projectId)) {
    return {
      jobs,
      message: `${project.name} has no ${job.skill} work, so the job stays where it was.`,
    };
  }

  return {
    jobs: jobs.map((other) => (other === job ? { ...job, project: projectId, day } : other)),
    message: `${job.skill} job moved to ${project.name}, ${dayLabel(day)}.`,
  };
};

export const planSkill = (
  jobs: ProjectJob[],
  skill: string,
  ownProjectId: number,
  projectId: number,
  day: number,
): MoveResult<ProjectJob> => {
  if (ownProjectId !== projectId) {
    return { jobs, message: "A skill can only be planned on its own project." };
  }

  const project = findById(projects, projectId);
  return {
    jobs: [...jobs, projectJob(`c${jobs.length + 1}`, projectId, day, skill, [], FULL_DAY)],
    message: `New ${FULL_DAY} hour ${skill} job for ${project.name} on ${dayLabel(day)}.`,
  };
};

export const moveTechnicianJob = (
  jobs: TechnicianJob[],
  jobId: string,
  technicianCode: string | null,
  day: number,
): MoveResult<TechnicianJob> => {
  const job = findById(jobs, jobId);
  const locked = lockedMessage(job);
  if (locked) return { jobs, message: locked };

  const moved = jobs.map((other) =>
    other === job ? { ...job, technician: technicianCode, day } : other,
  );
  const technician = technicians.find(({ code }) => code === technicianCode);
  if (!technician) return { jobs: moved, message: `${job.number} is unassigned again.` };

  const absence = absenceOn(technician, day);
  const warning = absence ? `, but that day is ${absence.toLowerCase()}` : "";
  return {
    jobs: moved,
    message: `${job.number} is planned for ${technician.name} on ${dayLabel(day)}${warning}.`,
  };
};

export const absenceOn = (technician: Technician, day: number) =>
  day === HOLIDAY ? "Holiday" : technician.absences?.[day];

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
