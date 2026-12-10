import { WorkspaceModel } from '@projectstorm/react-workspaces-core';
import { describe, expect, it, vi } from 'vitest';
import { AdvancedLayoutEngine } from '../../src/stores/workspace/layout-engines/AdvancedLayoutEngine';
import { WorkspaceHint } from '../../src/stores/workspace/layout-engines/AbstractLayoutEngine';
import { ReactorTabFactoryModel } from '../../src/stores/workspace/react-workspaces/ReactorTabFactory';
import type { WorkspaceStore } from '../../src/stores/workspace/WorkspaceStore';

vi.mock('../../src/stores/workspace/WorkspaceStore', () => ({ WorkspaceStore: class {} }));

function openCoupledEditors(groups: ReactorTabFactoryModel[]) {
  const tabs = () => groups.flatMap((group) => group.children);
  const engine = new AdvancedLayoutEngine();
  engine.store = {
    getActiveWorkspace: () => ({}),
    getRoot: () => ({
      children: groups,
      addModel: (group, index) => groups.splice(index, 0, group)
    }),
    flatten: tabs
  } as unknown as WorkspaceStore;
  vi.spyOn(engine, 'findExistingMatchingModel').mockImplementation((input) =>
    tabs().find((tab) => tab.type === input.type)
  );
  return engine.addModels([new WorkspaceModel('xml'), new WorkspaceModel('js')], { hint: WorkspaceHint.COUPLED });
}

describe('AdvancedLayoutEngine coupled placement', () => {
  it('creates a second pane for a fresh pair', () => {
    // [ empty ]  ->  [ XML ] [ JS ]
    const groups = [new ReactorTabFactoryModel()];
    const [xml, js] = openCoupledEditors(groups);

    expect(groups).toHaveLength(2);
    expect(groups[0].children).toEqual([xml]);
    expect(groups[1].children).toEqual([js]);
    expect([xml.type, js.type]).toEqual(['xml', 'js']);
  });

  it.each(['xml', 'js'])('keeps the open %s editor and selects its partner in the neighboring pane', async (type) => {
    // [ empty ] [ other ] [ XML ]  ->  [ empty ] [ other, *JS ] [ XML ]
    // [ empty ] [ other ] [ JS  ]  ->  [ empty ] [ other, *XML ] [ JS ]
    const empty = new ReactorTabFactoryModel();
    const neighbor = new ReactorTabFactoryModel();
    const existing = new ReactorTabFactoryModel();
    const other = new WorkspaceModel('other');
    const editor = new WorkspaceModel(type);
    neighbor.addModel(other);
    existing.addModel(editor);

    const [xml, js] = openCoupledEditors([empty, neighbor, existing]);
    const partner = type === 'xml' ? js : xml;
    expect(type === 'xml' ? xml : js).toBe(editor);
    expect(empty.children).toHaveLength(0);
    expect(neighbor.children).toEqual([other, partner]);
    await vi.waitFor(() => expect(neighbor.getSelected()).toBe(partner));
  });

  it('selects both existing editors when they already occupy separate panes', async () => {
    // [ XML, *A ] [ JS, *B ]  ->  [ *XML, A ] [ *JS, B ]
    const left = new ReactorTabFactoryModel();
    const right = new ReactorTabFactoryModel();
    const xml = new WorkspaceModel('xml');
    const js = new WorkspaceModel('js');
    const a = new WorkspaceModel('a');
    const b = new WorkspaceModel('b');
    left.addModel(xml).addModel(a);
    right.addModel(js).addModel(b);
    left.setSelected(a);
    right.setSelected(b);
    await vi.waitFor(() => {
      expect(left.getSelected()).toBe(a);
      expect(right.getSelected()).toBe(b);
    });

    openCoupledEditors([left, right]);
    await vi.waitFor(() => {
      expect(left.getSelected()).toBe(xml);
      expect(right.getSelected()).toBe(js);
    });
  });

  it.each(['js', 'other'])('preserves a shared pane with %s initially selected', (selected) => {
    // [ XML, *JS, other ]  ->  [ XML, *JS, other ]
    // [ XML, JS, *other ]  ->  [ *XML, JS, other ]
    const group = new ReactorTabFactoryModel();
    const groups = [group];
    const xml = new WorkspaceModel('xml');
    const js = new WorkspaceModel('js');
    const other = new WorkspaceModel('other');
    group.addModel(xml).addModel(js).addModel(other);
    group.defer = false;
    group.setSelected(selected === 'js' ? js : other);

    openCoupledEditors(groups);
    expect(groups).toHaveLength(1);
    expect(group.children).toEqual([xml, js, other]);
    expect(group.getSelected()).toBe(selected === 'js' ? js : xml);
  });
});
