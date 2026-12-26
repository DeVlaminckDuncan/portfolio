/**
 * Moving things on a planning board, for mouse, touch and keyboard.
 * A mouse or pen drags. A finger drags after holding still, so a swipe still scrolls. A tap selects an item, and a second tap on a cell drops it there.
 * Arrow keys move the focused job one cell.
 */
import type { PlanningCopy } from "./model";

export type BoardItem =
  | { kind: "job"; id: string }
  | { kind: "skill"; code: string; projectId: number };

interface BoardOptions {
  root: HTMLElement;
  copy: Pick<PlanningCopy, "selected" | "selectedWithKeys" | "nothingSelected">;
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
/** Milliseconds a finger holds a job before it can be dragged. */
const HOLD_TIME = 300;
/** Pixels from the edge where dragging with a finger starts to scroll, and how far per frame. */
const EDGE = 48;
const SCROLL_STEP = 6;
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

const preventDefault = (event: Event) => event.preventDefault();

export const setUpBoard = (options: BoardOptions) => {
  const { root, copy, drop, neighbour, locked, blockedRows, announce } = options;
  let selected: BoardItem | null = null;
  let ignoreClick = false;
  let touchDragging = false;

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
    const isTouch = start.pointerType === "touch";
    const scroller = root.querySelector<HTMLElement>(".plan-scroll");
    let ghost: HTMLElement | null = null;
    let over: HTMLElement | null = null;
    let x = start.clientX;
    let y = start.clientY;
    let frame = 0;

    const setOver = (cell: HTMLElement | null) => {
      over?.classList.remove("is-over");
      over = cell;
      over?.classList.add("is-over");
    };

    const follow = () => {
      if (!ghost) return;
      const box = root.getBoundingClientRect();
      ghost.style.left = `${x - box.left}px`;
      ghost.style.top = `${y - box.top}px`;
      setOver(cellAt(x, y));
    };

    /** A phone shows two days, so holding a job at an edge scrolls to the rest. */
    const scrollAtEdge = () => {
      const box = scroller?.getBoundingClientRect();
      if (scroller && box && y > box.top && y < box.bottom) {
        const label = scroller.querySelector<HTMLElement>(".plan-label")?.offsetWidth ?? 0;
        if (x > box.right - EDGE) scroller.scrollLeft += SCROLL_STEP;
        else if (x < box.left + label) scroller.scrollLeft -= SCROLL_STEP;
      }
      if (y < EDGE) window.scrollBy(0, -SCROLL_STEP);
      else if (y > window.innerHeight - EDGE) window.scrollBy(0, SCROLL_STEP);
      follow();
      frame = requestAnimationFrame(scrollAtEdge);
    };

    const lift = () => {
      select(null);
      markBlocked(item);
      ghost = source.cloneNode(true) as HTMLElement;
      ghost.classList.add("plan-ghost");
      ghost.style.width = `${Math.min(source.offsetWidth, 180)}px`;
      root.append(ghost);
      source.classList.add("is-dragged");
      if (isTouch) {
        touchDragging = true;
        // Without this the browser sends a click when the finger lifts.
        source.addEventListener("touchend", preventDefault, { once: true });
      }
      follow();
    };
    const holdTimer = isTouch ? setTimeout(lift, HOLD_TIME) : 0;

    const move = (event: PointerEvent) => {
      if (event.pointerId !== start.pointerId) return;
      x = event.clientX;
      y = event.clientY;
      if (!ghost) {
        if (Math.hypot(x - start.clientX, y - start.clientY) < DRAG_DISTANCE) return;
        // A finger that moves before the hold time is scrolling the page.
        if (isTouch) {
          cleanUp();
          return;
        }
        lift();
      }
      follow();
      if (isTouch && !frame) frame = requestAnimationFrame(scrollAtEdge);
    };

    const cleanUp = () => {
      clearTimeout(holdTimer);
      cancelAnimationFrame(frame);
      touchDragging = false;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };

    const stop = (event: PointerEvent) => {
      if (event.pointerId !== start.pointerId) return;
      cleanUp();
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

      if (event.type === "pointercancel") {
        source.removeEventListener("touchend", preventDefault);
        return;
      }
      const cell = cellAt(event.clientX, event.clientY);
      if (cell && !cell.contains(source)) place(item, cell.dataset.cell ?? "");
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
  };

  root.addEventListener("pointerdown", (event) => {
    const source = closest(event.target, itemSelector);
    if (!source || !event.isPrimary || event.button !== 0) return;
    const item = readItem(source);
    if (!locked(item)) startDrag(source, item, event);
  });

  // While a job is held, a moving finger drags it instead of scrolling, and no menu opens.
  const keepDragging = (event: Event) => {
    if (touchDragging) event.preventDefault();
  };
  root.addEventListener("touchmove", keepDragging, { passive: false });
  root.addEventListener("contextmenu", keepDragging);

  root.addEventListener("click", (event) => {
    if (ignoreClick) return;
    const source = closest(event.target, itemSelector);

    const cell = closest(event.target, "[data-cell]");

    // A day that already has jobs is still a day to drop on. Unassigned jobs can only be selected.
    if (selected && cell && source && !cell.contains(find(selected))) {
      if (!cell.matches("[data-unassigned]")) {
        place(selected, cell.dataset.cell ?? "");
        return;
      }
    }

    if (source) {
      const item = readItem(source);
      const reason = locked(item);
      const alreadySelected = source.classList.contains("is-selected");
      select(reason || alreadySelected ? null : item);
      // A click from the keyboard has no click count.
      const selectedMessage = event.detail === 0 ? copy.selectedWithKeys : copy.selected;
      announce(reason ?? (alreadySelected ? copy.nothingSelected : selectedMessage));
      return;
    }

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
