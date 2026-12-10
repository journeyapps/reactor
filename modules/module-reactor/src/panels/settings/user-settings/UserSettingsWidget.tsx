import { entitySettingsPrefix, SettingsCategory } from '../../../settings/SettingsCategory';
import * as React from 'react';
import { AbstractInteractiveSetting } from '../../../settings/AbstractInteractiveSetting';
import { PrefsStore } from '../../../stores/PrefsStore';
import { inject } from '../../../inversify.config';
import { IndividualSettingsWidget } from '../IndividualSettingsWidget';
import * as _ from 'lodash';
import { observer } from 'mobx-react';
import { CardWidget } from '../../../widgets/cards/CardWidget';
import { styled } from '../../../stores/themes/reactor-theme-fragment';
import { SearchablePanelWidget } from '../../../widgets/search/SearchablePanelWidget';
import { EntityControl } from '../../../controls/EntityControl';
import { SearchEvent, SearchEventMatch, trimSearch } from '@journeyapps/reactor-lib-search';
import { TabSelectionWidget } from '../../../widgets/tabs/TabSelectionWidget';
import { Select } from '../../../widgets/forms/selects';

namespace S {
  export const Panel = styled.div`
    container: preferences / inline-size;
    height: 100%;
  `;

  export const Sidebar = styled(TabSelectionWidget)`
    flex: 0 0 150px;
    @container preferences (max-width: 540px) {
      display: none;
    }
  `;

  export const CategorySelect = styled(Select)`
    display: none;
    @container preferences (max-width: 540px) {
      display: block;
    }
  `;

  export const Layout = styled.div`
    display: flex;
    height: 100%;
    gap: 8px;
    @container preferences (max-width: 540px) {
      flex-direction: column;
    }
  `;

  export const Groups = styled.div`
    flex: 1;
    min-width: 0;
    overflow: auto;
  `;

  export const Card = styled(CardWidget)`
    margin-bottom: 5px;
    margin-right: 5px;

    &:last-of-type {
      margin-bottom: 0;
    }
  `;

  export const Settings = styled.div`
    display: flex;
    flex-direction: column;
    row-gap: 6px;
  `;

  export const Setting = styled(IndividualSettingsWidget)`
    margin-bottom: 0;
  `;
}

interface ControlResult {
  control: AbstractInteractiveSetting;
  match: SearchEventMatch;
}

@observer
export class UserSettingsWidget<P extends {} = {}> extends React.Component<P> {
  @inject(PrefsStore)
  accessor prefsStore: PrefsStore;

  state: { category: string } = { category: SettingsCategory.APPEARANCE };

  getInteractiveControlGroups(search: SearchEvent): {
    [category: string]: ControlResult[];
  } {
    return _.chain(this.prefsStore.getInteractiveControls())
      .filter((c) => c.canBeChanged())
      .map((c) => {
        return { match: search.matches(c.options.name), control: c };
      })
      .filter((c) => !!c.match)
      .groupBy((result) => {
        return result.control.options.category;
      })
      .value();
  }

  /**
   * Sorted alphabetically by default
   */
  sortGroups(groups: string[]) {
    return groups.sort();
  }

  sortControls(controls: ControlResult[]) {
    return _.chain(controls)
      .sortBy([(c) => c.control.options.name])
      .sortBy([(c) => (c.control instanceof EntityControl ? -1 : 1)])
      .value();
  }

  categoryFor(group: string) {
    if (group.startsWith(entitySettingsPrefix)) return SettingsCategory.ENTITIES;
    return group;
  }

  render() {
    const { category } = this.state;
    return (
      <S.Panel>
        <SearchablePanelWidget
          getContent={(event) => {
            const groups = this.getInteractiveControlGroups(event);
            const groupNames = this.sortGroups(_.keys(groups));
            const categories = _.uniq(groupNames.map((group) => this.categoryFor(group)));
            const selected = categories.includes(category) ? category : categories[0];
            const searching = !!trimSearch(event.search);
            const visible = searching ? groupNames : groupNames.filter((group) => this.categoryFor(group) === selected);
            const select = (category: string) => this.setState({ category });

            return (
              <S.Layout>
                {!searching && categories.length > 0 && (
                  <>
                    <S.Sidebar
                      vertical
                      tabs={categories.map((name) => ({ key: name, name }))}
                      selected={selected}
                      tabSelected={select}
                    />
                    <S.CategorySelect
                      aria-label="Settings category"
                      value={selected}
                      onChange={(event) => select(event.target.value)}
                    >
                      {categories.map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </S.CategorySelect>
                  </>
                )}
                <S.Groups>
                  {visible.map((group) => {
                    const controls = groups[group];
                    return (
                      <S.Card
                        title={
                          !searching && group.startsWith(entitySettingsPrefix)
                            ? group.slice(entitySettingsPrefix.length)
                            : group
                        }
                        key={group}
                        sections={[
                          {
                            key: 'main',
                            content: () => {
                              return (
                                <S.Settings>
                                  {this.sortControls(controls).map((result) => (
                                    <S.Setting
                                      search={result.match}
                                      title={result.control.options.name}
                                      description={result.control.options.description}
                                      key={result.control.options.key}
                                    >
                                      {result.control.generateControl()}
                                    </S.Setting>
                                  ))}
                                </S.Settings>
                              );
                            }
                          }
                        ]}
                      />
                    );
                  })}
                </S.Groups>
              </S.Layout>
            );
          }}
        />
      </S.Panel>
    );
  }
}
