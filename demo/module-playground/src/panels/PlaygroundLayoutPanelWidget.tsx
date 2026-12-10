import * as React from 'react';
import { CardWidget, ioc, PanelButtonWidget, styled, WorkspaceHint, WorkspaceStore } from '@journeyapps/reactor-mod';
import { PlaygroundPanelModel } from './PlaygroundPanelFactory';

export const PlaygroundLayoutPanelWidget: React.FC = () => {
  const workspace = ioc.get(WorkspaceStore);
  const editors = () => new PlaygroundPanelModel('playground.editors');
  const forms = () => new PlaygroundPanelModel('playground.forms');

  return (
    <CardWidget
      title="Workspace layout"
      subHeading="Use advanced workspace management to try these placements. Close the example panels to start again."
      sections={[
        {
          key: 'tabs',
          content: () => (
            <S.Buttons>
              <PanelButtonWidget
                label="Open Editors (default placement)"
                action={() => {
                  workspace.addModel(editors());
                }}
              />
              <PanelButtonWidget
                label="Open Forms (default placement)"
                action={() => {
                  workspace.addModel(forms());
                }}
              />
              <PanelButtonWidget
                label="Open Editors + Forms (COUPLED hint)"
                action={() => {
                  workspace.addModels([editors(), forms()], { hint: WorkspaceHint.COUPLED });
                }}
              />
            </S.Buttons>
          )
        },
        {
          key: 'placements',
          content: () => (
            <S.Buttons>
              <PanelButtonWidget
                label="Open Editors, then Tables (exclude Editors’ pane)"
                action={() => {
                  const editor = workspace.addModel(editors());
                  workspace.addModels([new PlaygroundPanelModel('playground.tables')], { exclude: editor });
                }}
              />
              <PanelButtonWidget
                label="Open Actions (ISOLATED_TRAY hint)"
                action={() => {
                  workspace.addModels([new PlaygroundPanelModel('playground.actions')], {
                    hint: WorkspaceHint.ISOLATED_TRAY
                  });
                }}
              />
              <PanelButtonWidget
                label="Open Buttons in a 480 × 360 window"
                action={() => {
                  workspace.addModelInWindow(new PlaygroundPanelModel('playground.buttons'), {
                    width: 480,
                    height: 360
                  });
                }}
              />
            </S.Buttons>
          )
        }
      ]}
    />
  );
};

namespace S {
  export const Buttons = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  `;
}
