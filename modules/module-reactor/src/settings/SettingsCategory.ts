export enum SettingsCategory {
  APPEARANCE = 'Appearance',
  CODE_EDITOR = 'Code editor',
  DATE_AND_TIME = 'Date and time',
  ENTITIES = 'Entities',
  WORKSPACE = 'Workspace'
}

export const entitySettingsPrefix = `${SettingsCategory.ENTITIES}: `;
