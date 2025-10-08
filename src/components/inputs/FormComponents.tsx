import { useStore } from '@tanstack/react-form'
import { useFieldContext, useFormContext } from '@/hooks/form-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea as ShadcnTextarea } from '@/components/ui/textarea'
import * as ShadcnSelect from '@/components/ui/select'
import { Slider as ShadcnSlider } from '@/components/ui/slider'
import { Switch as ShadcnSwitch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Check, Minus, Plus } from 'lucide-react'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '../ui/command'
import { cn } from '@/lib/utils'
import { Calendar } from '../ui/calendar'
import type { DateRange } from 'react-day-picker'
import { Checkbox } from '../ui/checkbox'
import React from 'react'

export function SubscribeButton({ label, className}: { label: string, className: string }) {
  const form = useFormContext()
  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <Button className={className} type="submit" disabled={isSubmitting}>
          {label} 
        </Button>
      )}
    </form.Subscribe>
  )
}

function ErrorMessages({
  errors,
}: {
  errors: Array<string | { message: string }>
}) {
  if (!errors.length) return; 
  const firstError = errors[0]
  return (
    <>
        <div
          className="text-red-500 text-sm mt-1 mb-3 font-bold"
        >
          {typeof firstError === 'string' ? firstError : firstError.message}
        </div>
    </>
  )
}

export function TextField({
  label,
  placeholder,
  type = 'text' ,
}: {
  label?: string
  placeholder?: string
  type?: string

}) {
  const field = useFieldContext<string>()  // consente di avere l accesso a field
  const errors = useStore(field.store, (state) => state.meta.errors) 
  // controlla in maniera "specifica" i componenti di tutti i campi per segnalare immediatamente eventuali errori (state.meta.errors)-->   mostra errori specifici 

  return (
    <div>
      <Label htmlFor={label} className="mb-2 text-xl font-bold">
        {label}
      </Label>
      <Input
        type={type}
        value={field.state.value} // valore del campo
        placeholder={placeholder} 
        onBlur={field.handleBlur} // ti dice dove si trova l utente
        onChange={(e) => field.handleChange(e.target.value)} //aggiorna il valore
      />
      {field.state.meta.isTouched && !!errors.length && <ErrorMessages errors={errors} />}
    </div>
  )
}

export function TextArea({
  label,
  rows = 3,
}: {
  label: string
  rows?: number
}) {
  const field = useFieldContext<string>()
  const errors = useStore(field.store, (state) => state.meta.errors) 

  return (
    <div>
      <Label htmlFor={label} className="mb-2 text-xl font-bold">
        {label}
      </Label>
      <ShadcnTextarea
        id={label}
        value={field.state.value}
        onBlur={field.handleBlur}
        rows={rows}
        onChange={(e) => field.handleChange(e.target.value)}
      />
      {field.state.meta.isTouched && !!errors.length && <ErrorMessages errors={errors} />}
    </div>
  )
}

export function Select({
  label,
  values,
  placeholder,
}: {
  label: string
  values: Array<{ label: string; value: string }>
  placeholder?: string
}) {
  const field = useFieldContext<string>()
  const errors = useStore(field.store, (state) => state.meta.errors)

  return (
    <div>
      <ShadcnSelect.Select
        name={field.name}
        value={field.state.value}
        onValueChange={(value) => field.handleChange(value)}
      >
        <ShadcnSelect.SelectTrigger className="w-full">
          <ShadcnSelect.SelectValue placeholder={placeholder} />
        </ShadcnSelect.SelectTrigger>
        <ShadcnSelect.SelectContent>
          <ShadcnSelect.SelectGroup>
            <ShadcnSelect.SelectLabel>{label}</ShadcnSelect.SelectLabel>
            {values.map((value) => (
              <ShadcnSelect.SelectItem key={value.value} value={value.value}>
                {value.label}
              </ShadcnSelect.SelectItem>
            ))}
          </ShadcnSelect.SelectGroup>
        </ShadcnSelect.SelectContent>
      </ShadcnSelect.Select>
      {field.state.meta.isTouched && !!errors.length && <ErrorMessages errors={errors} />}
    </div>
  )
}

export function Slider({ label }: { label: string }) {
  const field = useFieldContext<number>()
  const errors = useStore(field.store, (state) => state.meta.errors)

  return (
    <div>
      <Label htmlFor={label} className="mb-2 text-xl font-bold">
        {label}
      </Label>
      <ShadcnSlider
        id={label}
        onBlur={field.handleBlur}
        value={[field.state.value]}
        onValueChange={(value) => field.handleChange(value[0])}
      />
      {field.state.meta.isTouched && !!errors.length && <ErrorMessages errors={errors} />}
    </div>
  )
}

export function Switch({ label }: { label: string }) {
  const field = useFieldContext<boolean>()
  const errors = useStore(field.store, (state) => state.meta.errors)

  return (
    <div>
      <div className="flex items-center gap-2">
        <ShadcnSwitch
          id={label}
          onBlur={field.handleBlur}
          checked={field.state.value}
          onCheckedChange={(checked) => field.handleChange(checked)}
        />
        <Label htmlFor={label}>{label}</Label>
      </div>
      {field.state.meta.isTouched && !!errors.length && <ErrorMessages errors={errors} />}
    </div>
  )
}

export function PlusMinus({ label, max }: { label: string, max?: number }) {
  const field = useFieldContext<number>()
  const errors = useStore(field.store, (state) => state.meta.errors)
  return (
    <>
      <div className="p-4 flex justify-between items-center gap-6">
        <div className="flex-1 inline-block">
            <div className="text-md">
            {label}
            </div>
        </div>
        <div className="flex justify-items-end justify-right space-x-4 inline-block">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 shrink-0 rounded-full"
              onClick={() => field.handleChange((value) => value - 1)}
              disabled={field.state.value === 0}
            ><Minus /></Button>
              <div className="flex inline-block justify-center">
                  {field.state.value}
              </div>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 shrink-0 rounded-full"
              onClick={() => field.handleChange((value) => value + 1)}
              disabled={field.state.value === max}
            ><Plus /></Button>
        </div>
      </div>
      {!!errors.length &&
        <div className="px-4 align-top">
          <ErrorMessages errors={errors} />
        </div>
      }
    </>
  )
}

export function SearchAndSelect( {label, options, onOptionSelected }: { label: string, options: Array<{ label: string; value: string }>, onOptionSelected?: () => void }) {
  const field = useFieldContext<string>()
  const errors = useStore(field.store, (state) => state.meta.errors)
  
  return (
    <Command>
      <CommandInput placeholder={label} className="h-9" />
      <CommandList>
        <CommandEmpty>No itinerary found.</CommandEmpty>
        <CommandGroup>
          {options.map((option) => (
            <CommandItem
              key={option.label}
              value={option.value}
              onSelect={(currentValue) => {
                field.handleChange((prev) => currentValue === prev ? "" : currentValue)
                onOptionSelected && onOptionSelected()
              }}
            >
              {option.label}
              <Check
                className={cn(
                  "ml-auto",
                  field.state.value === option.value ? "opacity-100" : "opacity-0"
                )}
              />
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

export function SingleDateSelection() {
  const field = useFieldContext<Date | undefined>()
  const errors = useStore(field.store, (state) => state.meta.errors)
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  return (
    <Calendar 
      mode={"single"}
      disabled={(date) => date > now}  
      selected={field.state.value}
      onSelect={(selected: Date | undefined) => field.handleChange(selected)}
      defaultMonth={now}
      numberOfMonths={1}
      className="rounded-lg border shadow-sm"    
      captionLayout="dropdown">
    </Calendar>
  )
}

export function DateRangeSelection() {
  const field = useFieldContext<DateRange | undefined>()
  const errors = useStore(field.store, (state) => state.meta.errors)
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  return (
    <Calendar
      mode={"range"}
      required={false}
      disabled={(date) => field.state.value?.from ? date < field.state.value.from : date < now}
      selected={field.state.value}
      onSelect={(selected: DateRange | undefined) => field.handleChange(selected)}
      defaultMonth={now}
      numberOfMonths={2}
      className="rounded-lg border shadow-sm"> 
    </Calendar>
  )
}

export function MultipleOptsSelection({options}: {options: ({value: string | number, disabled: boolean})[]}) {
  const field = useFieldContext<(string | number)[]>()
  const errors = useStore(field.store, (state) => state.meta.errors)
  const value = field.state.value ?? []
  console.log("MULTIPLE OPTS SELECTION VALUE: ", value)
  return (
    <div className="shadow-md p-4 w-fit shadow-soft-3xl rounded-lg bg-white text-[#344767] font-bold">
      <div className='flex flex-col'>
        {options.map((opt) => (
          <div className='inline-flex gap-5 p-1'>
            <Checkbox 
            key={opt.value}
            disabled={opt.disabled}
            checked={value?.includes(opt.value)}
            onCheckedChange={(checked: boolean) => {
              console.log("Checkbox: ", opt.value, ":", checked)
             
              const updatedCheckboxes = checked ? [...value, opt.value] : value.filter((v) => v !== opt.value) 
              field.handleChange(updatedCheckboxes)
            }}
            />
            <Label className='pl-6'>{opt.value}</Label>
          </div>
        ))}
      </div>
    </div>
  )
}

export function PriceRangeSlider({label, min, max}: {label: string, min: number, max: number}) {
  const field = useFieldContext<number[]>()
  const errors = useStore(field.store, (state) => state.meta.errors)
  return (
    <div className='p-4 gap-6'>
      <div className="text-md">
        {label}
      </div>
      <div className='mt-5'>
        <ShadcnSlider defaultValue={[min, max]}
          value={!!field.state.value?.length ? field.state.value : [min, max]}
          max={max} min={min} 
          step={1} name='Price Range' 
          onValueChange={(value) => 
            field.handleChange(value)}
        />
        <div className="flex justify-between mt-3 font-bold text-sm text-muted-foreground">
          <span>Min: {!!field.state.value ? field.state.value[0] : min}</span>
          <span>Max: {!!field.state.value ? field.state.value[1] : max}</span>
        </div>
      </div>
    </div>
  ) 
}