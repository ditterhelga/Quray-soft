export const PRESET_TABLE_GRID =
  'grid grid-cols-[minmax(0,1fr)_2rem_5rem_9rem_6rem_8rem] items-center gap-x-8'

export const PRESET_TABLE_GRID_PANEL_OPEN =
  'grid grid-cols-[minmax(0,1fr)_8rem] items-center gap-x-8'

export const PRESET_TABLE_GRID_SETS = PRESET_TABLE_GRID

export const PRESET_TABLE_GRID_EXPLORE =
  'grid grid-cols-[minmax(0,1fr)_5rem_9rem_5rem] items-center gap-x-8'

export const PRESET_TABLE_HEADER =
  `${PRESET_TABLE_GRID} pr-6 pl-4 text-sm font-light text-text-muted`

export const PRESET_TABLE_HEADER_PANEL_OPEN =
  `${PRESET_TABLE_GRID_PANEL_OPEN} pr-6 pl-4 text-sm font-light text-text-muted`

export const PRESET_TABLE_HEADER_SETS =
  `${PRESET_TABLE_GRID_SETS} pr-6 pl-4 text-sm font-light text-text-muted`

export const PRESET_TABLE_HEADER_EXPLORE =
  `${PRESET_TABLE_GRID_EXPLORE} pr-6 pl-4 text-sm font-light text-text-muted`

/** Narrower grid for the add-presets picker modal (no actions column). */
export const PRESET_TABLE_GRID_PICKER =
  'grid grid-cols-[minmax(0,1fr)_4rem_5.5rem_5rem_minmax(0,max-content)] items-center gap-x-4'

export const PRESET_TABLE_HEADER_PICKER =
  `${PRESET_TABLE_GRID_PICKER} pr-6 pl-4 text-sm font-light text-text-muted`

  export const PRESET_TABLE_ACTIONS_CELL = 'flex items-center justify-end gap-4'

export const PRESET_TABLE_STATUS_HEADER_CELL =
  'ml-2 inline-flex w-[30px] justify-center'

export const PRESET_TABLE_STATUS_CELL =
  'flex items-center justify-start pl-2'

/** 12px right offset for the favourite star in the combined status/actions column. */
export const PRESET_TABLE_FAVOURITE_STAR_OFFSET = 'ml-3'

export const PRESET_TABLE_ZONES_CELL_LIBRARY = 'flex justify-center'

export const PRESET_TABLE_MIN_WIDTH_CLASS = 'min-w-[70rem]'
