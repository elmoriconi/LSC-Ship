import { createFormHook } from '@tanstack/react-form'

import {
  DateRangeSelection,
  MultipleOptsSelection,
  PlusMinus,
  PriceRangeSlider,
  SearchAndSelect,
  Select,
  SingleDateSelection,
  SubscribeButton,
  TextArea,
  TextField,
} from '../components/inputs/FormComponents'
import { fieldContext, formContext } from './form-context'
import { AlertDialogAction } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

export const { useAppForm, withForm } = createFormHook({
  fieldComponents: {
    TextField,
    Select,
    TextArea,
    PlusMinus,
    SearchAndSelect,
    SingleDateSelection,
    DateRangeSelection,
    MultipleOptsSelection,
    PriceRangeSlider
  },
  formComponents: {
    SubscribeButton,
    AlertDialogAction,
    Button,
  },
  fieldContext,
  formContext,
})
