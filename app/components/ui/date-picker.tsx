import * as React from "react"
import Calendar from "./calendar"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"
import Button from "./button"
import { HugeiconsIcon } from "@hugeicons/react"
import { Calendar01Icon } from "@hugeicons/core-free-icons"

export interface DatePickerProps extends React.HTMLAttributes<any> {
  value?: any;
  onChange?: (...args: any[]) => void;
  placeholder?: string;
  disabled?: boolean;
}


const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

const DatePicker = React.forwardRef<HTMLButtonElement, DatePickerProps>((
  {
    className,
  value,
  onChange,
  placeholder = "Pick a date",
  disabled = false,
  ...props
  },
  ref
) => {
  const [date, setDate] = React.useState(value || null)
  const [isOpen, setIsOpen] = React.useState(false)

  React.useEffect(() => {
    setDate(value || null)
  }, [value])

  const handleSelect = (selectedDate: Date) => {
    setDate(selectedDate)
    onChange?.(selectedDate)
    setIsOpen(false)
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          ref={ref}
          variant="outline"
          disabled={disabled}
          className={clsx(
            "w-full h-11 justify-start text-left rounded-md border border-foreground bg-background font-normal text-foreground hover:bg-muted/60 px-3 gap-0",
            !date && "text-muted-foreground",
className
          )}
          {...props}
        >
          <HugeiconsIcon icon={Calendar01Icon} size={16} className="mr-2 shrink-0 text-muted-foreground" />
          <span className="truncate font-serif text-base tabular-nums">
            {date ? date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : placeholder}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 z-50">
        <Calendar
          value={date}
          onChange={handleSelect}
        />
      </PopoverContent>
    </Popover>
  )
})
DatePicker.displayName = "DatePicker"

export { DatePicker }
export default DatePicker
