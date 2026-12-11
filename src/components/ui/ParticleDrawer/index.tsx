import { useContext, useRef, useState } from "react";

import { ParticulesContext } from "../../../types/Types";
import { useDrawerMode } from "../../../hooks/useMediaQuery";
import { useDrawerBehavior } from "../../../hooks/useDrawerBehavior";
import { SHEET_HEIGHT, useSheetDrag } from "../../../hooks/useSheetDrag";
import { IconAddParticle, IconClose } from "../Icon";
import { IconButton } from "../IconButton";
import { ParticleList } from "../ParticleList";
import { CenterOfMassTab } from "./CenterOfMassTab";
import { Backdrop, Body, Footer, Handle, Inner, Panel, TabButton, Top } from "./styles";

type TabId = "particles" | "cm";

const TABS: { id: TabId; label: string }[] = [
  { id: "particles", label: "Partículas" },
  { id: "cm", label: "Centro de massa" },
];

// Painel retratil de particulas: fixo a direita (>= 1280px, empurra o grafico),
// sobreposto com backdrop-blur (768-1279px) ou bottom sheet arrastavel (< 768px).
export function ParticleDrawer() {
  const { particules, isDrawerOpen, closeDrawer, handleOpenNewParticuleModal } =
    useContext(ParticulesContext);
  const mode = useDrawerMode();
  const [tab, setTab] = useState<TabId>("particles");
  const panelRef = useRef<HTMLElement>(null);
  const overlay = mode !== "docked";

  useDrawerBehavior(panelRef, isDrawerOpen, overlay, closeDrawer);
  const sheet = useSheetDrag(closeDrawer);

  return (
    <>
      {overlay && <Backdrop $open={isDrawerOpen} onClick={closeDrawer} aria-hidden="true" />}
      <Panel
        id="particle-drawer"
        ref={panelRef}
        $mode={mode}
        $open={isDrawerOpen}
        $sheetHeight={SHEET_HEIGHT[sheet.snap]}
        $offset={sheet.offset}
        $dragging={sheet.dragging}
        role={overlay ? "dialog" : "complementary"}
        aria-modal={overlay ? true : undefined}
        aria-label="Painel de partículas"
        aria-hidden={!isDrawerOpen}
      >
        <Inner $mode={mode}>
          {mode === "sheet" && (
            <Handle aria-hidden="true" {...sheet.handleProps}>
              <span />
            </Handle>
          )}
          <Top>
            <div role="tablist" aria-label="Seções do painel">
              {TABS.map(({ id, label }) => (
                <TabButton
                  key={id}
                  role="tab"
                  id={`drawer-tab-${id}`}
                  aria-selected={tab === id}
                  aria-controls={`drawer-panel-${id}`}
                  onClick={() => setTab(id)}
                >
                  {label}
                  {id === "particles" && <span className="count">{particules.length}</span>}
                </TabButton>
              ))}
            </div>
            <IconButton aria-label="Fechar painel" title="Fechar" onClick={closeDrawer}>
              <IconClose />
            </IconButton>
          </Top>

          <Body role="tabpanel" id={`drawer-panel-${tab}`} aria-labelledby={`drawer-tab-${tab}`}>
            {tab === "particles" ? <ParticleList /> : <CenterOfMassTab />}
          </Body>

          {tab === "particles" && (
            <Footer>
              <button type="button" onClick={handleOpenNewParticuleModal}>
                <IconAddParticle />
                Adicionar partícula
              </button>
            </Footer>
          )}
        </Inner>
      </Panel>
    </>
  );
}
