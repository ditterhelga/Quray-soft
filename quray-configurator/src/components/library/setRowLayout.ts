/** Name-cell indent for presets nested under a set (Sets tab). pl-8 = 32px on the 4px spacing scale. */
export function setNestedPresetNameIndentClassName() {
  return 'pl-8'
}

export function setNestedPresetNameCellClassName() {
  return `min-w-0 ${setNestedPresetNameIndentClassName()}`
}

export function setNestedAddPresetRowClassName() {
  return 'pt-6 pb-8 pl-4'
}

export function setNestedAddPresetButtonWrapClassName() {
  return setNestedPresetNameIndentClassName()
}

export function setRowNestedEnclosureClassName() {
  return 'rounded-b-lg border border-t-0 border-border'
}
