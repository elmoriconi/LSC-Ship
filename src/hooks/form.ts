import { createFormHook } from '@tanstack/react-form'

import {
  Select,
  SubscribeButton,
  TextArea,
  TextField,
} from '../components/inputs/FormComponents'
import { fieldContext, formContext } from './form-context'
import { AlertDialogAction } from '@/components/ui/alert-dialog'

export const { useAppForm } = createFormHook({
  fieldComponents: {
    TextField,
    Select,
    TextArea,
  },
  formComponents: {
    SubscribeButton,
    AlertDialogAction,
  },
  fieldContext,
  formContext,
})
