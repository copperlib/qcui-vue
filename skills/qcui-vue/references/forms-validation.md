# Forms & Validation Components

## `QCInput`
- **Props**: `modelValue?: string | number`, `type?: string` (`'text'`), `size?: QCSize`, `placeholder?: string`, `disabled?: boolean`, `readonly?: boolean`, `clearable?: boolean`, `showPassword?: boolean`, `maxlength?: number`, `showCount?: boolean`, `status?: 'default' | 'success' | 'warning' | 'error'`, `prefix?: string`, `suffix?: string`, `id?: string`, `name?: string`, `autocomplete?: string`, `autofocus?: boolean`
- **Slots**: `prefix`, `suffix`, `prepend`, `append`
- **Events**: `update:modelValue`, `input`, `change`, `focus`, `blur`, `clear`, `keydown`
- **Expose**: `focus()`, `blur()`, `select()`, `inputRef`

## `QCTextarea`
- **Props**: `modelValue?: string`, `placeholder?: string`, `rows?: number` (`3`), `disabled?: boolean`, `readonly?: boolean`, `clearable?: boolean`, `maxlength?: number`, `showCount?: boolean`, `autosize?: boolean | { minRows?: number; maxRows?: number }`, `resize?: 'none' | 'vertical' | 'horizontal' | 'both'` (`'vertical'`), `status?: QCValidationStatus`, `id?: string`, `name?: string`
- **Events**: `update:modelValue`, `input`, `change`, `focus`, `blur`, `clear`
- **Expose**: `focus()`, `blur()`, `textareaRef`

## `QCInputNumber`
- **Props**: `modelValue?: number | null` (`0`), `min?: number`, `max?: number`, `step?: number` (`1`), `precision?: number`, `size?: QCSize`, `disabled?: boolean`, `readonly?: boolean`, `placeholder?: string`, `controls?: boolean` (`true`)
- **Events**: `update:modelValue`, `change`, `focus`, `blur`

## `QCCheckbox` & `QCCheckboxGroup`
- **QCCheckbox Props**: `modelValue?: boolean`, `value?: string | number | boolean`, `label?: string`, `disabled?: boolean`, `indeterminate?: boolean`, `size?: QCSize`
- **QCCheckbox Events**: `update:modelValue`, `change`
- **QCCheckboxGroup Props**: `modelValue?: QCCheckboxValue[]`, `disabled?: boolean`, `size?: QCSize`, `direction?: 'horizontal' | 'vertical'`, `min?: number`, `max?: number`
- **QCCheckboxGroup Events**: `update:modelValue`, `change`

## `QCRadio` & `QCRadioGroup`
- **QCRadio Props**: `modelValue?: QCRadioValue`, `value: QCRadioValue` (required), `label?: string`, `disabled?: boolean`, `size?: QCSize`, `name?: string`
- **QCRadioGroup Props**: `modelValue?: QCRadioValue`, `disabled?: boolean`, `size?: QCSize`, `direction?: 'horizontal' | 'vertical'`, `variant?: 'default' | 'button'`, `name?: string`
- **Events**: `update:modelValue`, `change`

## `QCSwitch`
- **Props**: `modelValue?: boolean | string | number` (`false`), `activeValue?: QCSwitchValue` (`true`), `inactiveValue?: QCSwitchValue` (`false`), `activeText?: string`, `inactiveText?: string`, `disabled?: boolean`, `loading?: boolean`, `size?: QCSize`
- **Events**: `update:modelValue`, `change`

## `QCSelect`
- **Props**: `modelValue?: QCSelectValue | QCSelectValue[] | null`, `options?: QCSelectOption[]` (`{ label: string; value: string | number; disabled?: boolean }[]`), `multiple?: boolean`, `searchable?: boolean`, `clearable?: boolean`, `disabled?: boolean`, `placeholder?: string`, `size?: QCSize`, `status?: QCValidationStatus`, `emptyText?: string`, `maxTagCount?: number`
- **Events**: `update:modelValue`, `change`, `visible-change`, `clear`

## `QCSlider`
- **Props**: `modelValue?: number` (`0`), `min?: number` (`0`), `max?: number` (`100`), `step?: number` (`1`), `disabled?: boolean`, `showTooltip?: boolean` (`true`), `showStops?: boolean`, `marks?: Record<number, string>`
- **Events**: `update:modelValue`, `change`

## `QCForm` & `QCFormItem`
- **QCForm Props**: `model?: Record<string, unknown>`, `rules?: QCFormRules`, `labelWidth?: string | number`, `labelPosition?: 'left' | 'right' | 'top'` (`'top'`), `size?: QCSize`, `disabled?: boolean`, `inline?: boolean`
- **QCForm Expose**: `validate(): Promise<boolean>`, `validateField(prop: string): Promise<boolean>`, `resetFields(): void`, `clearValidate(props?: string[]): void`
- **QCFormItem Props**: `label?: string`, `prop?: string`, `required?: boolean`, `help?: string`, `error?: string`, `rules?: QCFormRule | QCFormRule[]`
- **QCFormRule**: `{ required?: boolean; message?: string; min?: number; max?: number; pattern?: RegExp; trigger?: 'blur' | 'change' | ('blur' | 'change')[]; validator?: (value, model) => boolean | string | Promise<boolean | string> }`
