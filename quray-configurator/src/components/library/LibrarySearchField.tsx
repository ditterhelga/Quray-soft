import { SearchField } from '@/components/ui/SearchField'

type LibrarySearchFieldProps = {
  value: string
  onValueChange: (query: string) => void
}

/** Search input used on the Library page (via LibraryFiltersRow). */
export function LibrarySearchField({ value, onValueChange }: LibrarySearchFieldProps) {
  return <SearchField value={value} onValueChange={onValueChange} />
}
