/**
 * Moving things on a planning board, for mouse, touch and keyboard.
 * A mouse or pen drags. A tap selects an item, and a second tap on a cell drops it there.
 * Arrow keys move the focused job one cell.
 */
import type { PlanningCopy } from "./model";

export type BoardItem =
  | { kind: "job"; id: string }
  | { kind: "skill"; code: string; projectId: number };

interface BoardOptions {
  root: HTMLElement;
  copy: Pick<PlanningCopy, "selected" | "nothingSelected">;
  /** Move the item to a cell and render again. */
  drop: (item: BoardItem, cell: string) => void;
  /** Cell next to the job in the given direction, or null at the edge. */
  neighbour: (jobId: string, rows: number, columns: number) => string | null;
  /** Message that explains why the item can't move, or null when it can. */
  locked: (item: BoardItem) => string | null;
  /** Rows that can't take the item. */
  blockedRows?: (item: BoardItem) => string[];
  announce: (message: string) => void;
}

const DRAG_DISTANCE = 5;
const arrows: Record<string, [rows: number, columns: number]> = {
  ArrowLeft: [0, -1],
  ArrowRight: [0, 1],
  ArrowUp: [-1, 0],
  ArrowDown: [1, 0],
};

const itemSelector = "[data-job], [data-skill]";

const readItem = (element: HTMLElement): BoardItem =>
  element.dataset.job
    ? { kind: "job", id: element.dataset.job }
    : {
        kind: "skill",
        code: element.dataset.skill ?? "",
        projectId: Number(element.dataset.project),
      };

const selectorFor = (item: BoardItem) =>
  item.kind === "job"
    ? `[data-job="${item.id}"]`
    : `[data-skill="${item.code}"][data-project="${item.projectId}"]`;

const closest = (target: EventTarget | null, selector: string) =>
  target instanceof Element ? target.closest<HTMLElement>(selector) : null;

export const setUpBoard = (options: BoardOptions) => {
  const { root, copy, drop, neighbour, locked, blockedRows, announce } = options;
  let selected: BoardItem | null = null;
  let ignoreClick = false;

  const find = (item: BoardItem) => root.querySelector<HTMLElement>(selectorFor(item));

  const markBlocked = (item: BoardItem | null) => {
    const blocked = item ? (blockedRows?.(item) ?? []) : [];
    for (const row of root.querySelectorAll<HTMLElement>("[data-row]")) {
      row.classList.toggle("is-blocked", blocked.includes(row.dataset.row ?? ""));
    }
  };

  const select = (item: BoardItem | null) => {
    for (const element of root.querySelectorAll(".is-selected")) {
      element.classList.remove("is-selected");
    }
    selected = item;
    if (item) find(item)?.classList.add("is-selected");
    markBlocked(item);
  };

  const place = (item: BoardItem, cell: string) => {
    select(null);
    drop(item, cell);
  };

  const cellAt = (x: number, y: number) => {
    const cell = closest(document.elementFromPoint(x, y), "[data-cell]");
    return cell && root.contains(cell) ? cell : null;
  };

  const startDrag = (source: HTMLElement, item: BoardItem, start: PointerEvent) => {
    let ghost: HTMLElement | null = null;
    let over: HTMLElement | null = null;

    const setOver = (cell: HTMLElement | null) => {
      over?.classList.remove("is-over");
      over = cell;
      over?.classList.add("is-over");
    };

    const move = (event: PointerEvent) => {
      if (!ghost) {
        const distance = Math.hypot(event.clientX - start.clientX, event.clientY - start.clientY);
        if (distance < DRAG_DISTANCE) return;
        select(null);
        markBlocked(item);
        ghost = source.cloneNode(true) as HTMLElement;
        ghost.classList.add("plan-ghost");
        ghost.style.width = `${Math.min(source.offsetWidth, 180)}px`;
        root.append(ghost);
        source.classList.add("is-dragged");
      }
      const box = root.getBoundingClientRect();
      ghost.style.left = `${event.clientX - box.left}px`;
      ghost.style.top = `${event.clientY - box.top}px`;
      setOver(cellAt(event.clientX, event.clientY));
    };

    const stop = (event: PointerEvent) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
      if (!ghost) return;

      ghost.remove();
      source.classList.remove("is-dragged");
      setOver(null);
      markBlocked(null);
      // The browser still sends a click after a drag.
      ignoreClick = true;
      setTimeout(() => {
        ignoreClick = false;
      });

      const cell = event.type === "pointerup" ? cellAt(event.clientX, event.clientY) : null;
      if (cell && !cell.contains(source)) place(item, cell.dataset.cell ?? "");
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
  };

  root.addEventListener("pointerdown", (event) => {
    const source = closest(event.target, itemSelector);
    if (!source || event.pointerType === "touch" || event.button !== 0) return;
    const item = readItem(source);
    if (!locked(item)) startDrag(source, item, event);
  });

  root.addEventListener("click", (event) => {
    if (ignoreClick) return;
    const source = closest(event.target, itemSelector);

    if (source) {
      const item = readItem(source);
      const reason = locked(item);
      const alreadySelected = source.classList.contains("is-selected");
      select(reason || alreadySelected ? null : item);
      announce(reason ?? (alreadySelected ? copy.nothingSelected : copy.selected));
      return;
    }

    const cell = closest(event.target, "[data-cell]");
    if (selected && cell) place(selected, cell.dataset.cell ?? "");
  });

  root.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && selected) {
      select(null);
      announce(copy.nothingSelected);
      return;
    }

    const source = closest(event.target, itemSelector);
    if (!source) return;
    const item = readItem(source);

    if (item.kind === "skill" && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      place(item, `${item.projectId}:2`);
      find(item)?.focus();
      return;
    }

    const direction = arrows[event.key];
    if (!direction || item.kind !== "job") return;
    event.preventDefault();
    const cell = neighbour(item.id, ...direction);
    if (cell) {
      place(item, cell);
      find(item)?.focus();
    }
  });
};
