import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useCallback, useEffect, useRef, useState } from "react";
import { Viewport3D } from "@/components/viewport/Viewport3D";
import { ModelHierarchyPanel } from "@/components/panels/ModelHierarchyPanel";
import { PropertiesPanel } from "@/components/panels/PropertiesPanel";
import { TimelinePanel } from "@/components/timeline/TimelinePanel";
import { StatusBar } from "@/components/layout/StatusBar";
import { ResizeHandle } from "@/components/layout/ResizeHandle";
import { useAnimationStore } from "@/store/animationStore";
import { useModelStore } from "@/store/modelStore";
import { useImportReference } from "@/hooks/useImportReference";
import { HtmlTo3dModal } from "@/components/modals/HtmlTo3dModal";
import {
  copySelectedBoneTransforms,
  deleteKeyframesAtPlayheadForSelection,
  mirrorSelectedBonesOnX,
  pasteSelectedBoneTransforms,
  resetSelectedBones,
  setKeyframesForSelection,
} from "@/lib/app-actions";
import {
  clampLayout,
  loadLayoutPreferences,
  LAYOUT_LIMITS,
  saveLayoutPreferences,
  type LayoutPreferences,
} from "@/lib/layout-preferences";

const MOBILE_PANELS = ["Scene", "Hierarchy", "Properties"] as const;

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
}

export function AppShell() {
  const setTransformMode = useAnimationStore((s) => s.setTransformMode);
  const togglePlay = useAnimationStore((s) => s.togglePlay);
  const stepFrame = useAnimationStore((s) => s.stepFrame);
  const toggleGizmoSpace = useAnimationStore((s) => s.toggleGizmoSpace);
  const selectAllActive = useModelStore((s) => s.selectAllActive);
  const clearActiveSelection = useModelStore((s) => s.clearActiveSelection);
  const undo = useAnimationStore((s) => s.undo);
  const redo = useAnimationStore((s) => s.redo);
  const { openReferenceFile } = useImportReference();

  const [mobilePanel, setMobilePanel] = useState<(typeof MOBILE_PANELS)[number]>("Scene");
  const [layout, setLayout] = useState<LayoutPreferences>(() => loadLayoutPreferences());
  const [htmlReferenceOpen, setHtmlReferenceOpen] = useState(false);
  const shellRef = useRef<HTMLDivElement>(null);

  const patchLayout = useCallback(
    (patch: Partial<LayoutPreferences> | ((prev: LayoutPreferences) => Partial<LayoutPreferences>)) => {
      setLayout((prev) => {
        const next = typeof patch === "function" ? patch(prev) : patch;
        return clampLayout({ ...prev, ...next });
      });
    },
    []
  );

  useEffect(() => {
    saveLayoutPreferences(layout);
  }, [layout]);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;
    const ro = new ResizeObserver(() => {
      const maxTimeline = Math.max(LAYOUT_LIMITS.timelineHeight.min, Math.floor(shell.clientHeight * 0.72));
      setLayout((prev) =>
        prev.timelineHeight > maxTimeline ? clampLayout({ ...prev, timelineHeight: maxTimeline }) : prev
      );
    });
    ro.observe(shell);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTypingTarget(e.target)) return;

      const mod = e.ctrlKey || e.metaKey;

      if (mod && e.key.toLowerCase() === "a") {
        const inTimeline =
          (e.target as HTMLElement).closest("[data-timeline-panel]") ??
          document.querySelector("[data-timeline-panel]:focus-within");
        if (inTimeline) return;
        e.preventDefault();
        selectAllActive();
        return;
      }

      if (mod && e.key.toLowerCase() === "d") {
        e.preventDefault();
        clearActiveSelection();
        return;
      }

      if (mod && e.key.toLowerCase() === "c") {
        e.preventDefault();
        copySelectedBoneTransforms();
        return;
      }

      if (mod && e.key.toLowerCase() === "v") {
        e.preventDefault();
        pasteSelectedBoneTransforms();
        return;
      }

      if (mod && e.key.toLowerCase() === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
        return;
      }

      if (mod && (e.key.toLowerCase() === "y" || (e.key.toLowerCase() === "z" && e.shiftKey))) {
        e.preventDefault();
        redo();
        return;
      }

      if (e.key === "w" || e.key === "W") setTransformMode("translate");
      else if (e.key === "e" || e.key === "E") setTransformMode("rotate");
      else if (e.key === "r" || e.key === "R") setTransformMode("scale");
      else if (e.key === " ") {
        e.preventDefault();
        togglePlay();
      } else if (e.key === "Escape") clearActiveSelection();
      else if (e.key === "k" || e.key === "K") {
        e.preventDefault();
        setKeyframesForSelection();
      } else if (e.key === "Home") {
        e.preventDefault();
        resetSelectedBones();
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        useModelStore.getState().requestFrameCamera();
      } else if (e.key === ".") {
        e.preventDefault();
        useModelStore.getState().requestFrameSelection();
      } else if (e.key === "g" || e.key === "G") {
        useModelStore.getState().toggleGrid();
      } else if (e.key === "l" || e.key === "L") {
        useModelStore.getState().cycleLightingMode();
      } else if (e.key === "h" || e.key === "H") {
        useModelStore.getState().toggleShadows();
      } else if (e.key === "o" || e.key === "O") {
        useModelStore.getState().toggleOrthographicCamera();
      } else if (e.key === "x" || e.key === "X") {
        toggleGizmoSpace();
      } else if (e.key === "m" || e.key === "M") {
        mirrorSelectedBonesOnX();
      } else if (e.key === "Delete" || e.key === "Backspace") {
        if (mod) return;
        if (useAnimationStore.getState().timelineSelectedKeyframeCount > 0) return;
        const modelState = useModelStore.getState();
        if (
          modelState.viewportSelectionTarget === "parts" &&
          modelState.meshElementMode !== "object"
        ) {
          e.preventDefault();
          modelState.deleteSelectedMeshElements();
          return;
        }
        e.preventDefault();
        deleteKeyframesAtPlayheadForSelection();
      } else if (e.key === "1") {
        if (useModelStore.getState().viewportSelectionTarget === "parts") {
          useModelStore.getState().setMeshElementMode("object");
        }
      } else if (e.key === "2") {
        if (useModelStore.getState().viewportSelectionTarget === "parts") {
          useModelStore.getState().setMeshElementMode("vertex");
        }
      } else if (e.key === "3") {
        if (useModelStore.getState().viewportSelectionTarget === "parts") {
          useModelStore.getState().setMeshElementMode("edge");
        }
      } else if (e.key === "4") {
        if (useModelStore.getState().viewportSelectionTarget === "parts") {
          useModelStore.getState().setMeshElementMode("face");
        }
      } else if (mod && e.shiftKey && e.key.toLowerCase() === "i") {
        e.preventDefault();
        useModelStore.getState().invertBoneSelection();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepFrame(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepFrame(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setTransformMode, togglePlay, stepFrame, toggleGizmoSpace, clearActiveSelection, selectAllActive, undo, redo]);

  const timelineMaxHeight = () => {
    const shell = shellRef.current;
    if (!shell) return LAYOUT_LIMITS.timelineHeight.max;
    return Math.max(LAYOUT_LIMITS.timelineHeight.min, Math.floor(shell.clientHeight * 0.72));
  };

  return (
    <div ref={shellRef} className="flex h-full min-h-0 flex-col overflow-hidden p-2 sm:p-4">
      <div role="group" aria-label="Workspace panel" className="mb-2 flex shrink-0 gap-1 rounded-lg border border-border bg-card p-1 lg:hidden">
        {MOBILE_PANELS.map((panel) => (
          <button key={panel} type="button" aria-pressed={mobilePanel === panel} onClick={() => setMobilePanel(panel)} className={cn("flex-1 rounded-md px-2 py-1.5 text-xs font-semibold", mobilePanel === panel ? "bg-primary text-background" : "text-foreground")}>
            {panel}
          </button>
        ))}
      </div>
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <aside
          className={cn("min-h-0 w-full shrink-0 flex-col overflow-hidden lg:flex lg:w-(--panel-width)", mobilePanel === "Hierarchy" ? "flex" : "hidden")}
          style={{ "--panel-width": `${layout.leftWidth}px` } as CSSProperties}
        >
          <ModelHierarchyPanel
            onImportReference3d={() => void openReferenceFile()}
            onImportReferenceHtml={() => setHtmlReferenceOpen(true)}
          />
        </aside>

        <ResizeHandle
          axis="horizontal"
          className="hidden lg:flex"
          onDrag={(delta) => patchLayout((prev) => ({ leftWidth: prev.leftWidth + delta }))}
        />

        <section aria-label="Scene viewport" className={cn("min-h-0 min-w-0 flex-1 overflow-hidden lg:block lg:min-w-[240px]", mobilePanel !== "Scene" && "hidden")}>
          <Viewport3D />
        </section>

        <ResizeHandle
          axis="horizontal"
          className="hidden lg:flex"
          onDrag={(delta) => patchLayout((prev) => ({ rightWidth: prev.rightWidth - delta }))}
        />

        <aside
          className={cn("h-full min-h-0 w-full shrink-0 flex-col overflow-hidden lg:flex lg:w-(--panel-width)", mobilePanel === "Properties" ? "flex" : "hidden")}
          style={{ "--panel-width": `${layout.rightWidth}px` } as CSSProperties}
        >
          <PropertiesPanel />
        </aside>
      </div>

      <ResizeHandle
        axis="vertical"
        onDrag={(delta) =>
          patchLayout((prev) => ({
            timelineHeight: Math.min(timelineMaxHeight(), prev.timelineHeight - delta),
          }))
        }
      />

      <div
        className="flex h-[min(var(--timeline-height),34dvh)] min-h-0 shrink-0 flex-col overflow-hidden lg:h-(--timeline-height)"
        style={{ "--timeline-height": `${layout.timelineHeight}px` } as CSSProperties}
      >
        <div className="min-h-0 flex-1 overflow-hidden">
          <TimelinePanel />
        </div>
        <StatusBar />
      </div>

      <HtmlTo3dModal
        isOpen={htmlReferenceOpen}
        onClose={() => setHtmlReferenceOpen(false)}
        mode="reference"
      />
    </div>
  );
}
