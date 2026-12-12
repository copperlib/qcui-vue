# Form & Input Components

## `QCInput`

- **Props**: `modelValue`, `type`, `size`, `placeholder`, `disabled`, `readonly`, `clearable`, `showPassword`, `maxlength`, `showCount`, `status`, `prefix`, `suffix`, `autofocus`.
- **Slots**: `prefix`, `suffix`, `prepend`, `append`.
- **Events**: `update:modelValue`, `input`, `change`, `focus`, `blur`, `clear`, `keydown`.
- **Expose**: `focus()`, `blur()`, `select()`.

## `QCTextarea`

- **Props**: `modelValue`, `placeholder`, `rows`, `disabled`, `readonly`, `clearable`, `maxlength`, `showCount`, `autosize`, `resize`, `status`.
- **Events**: `update:modelValue`, `input`, `change`, `focus`, `blur`, `clear`.

## `QCInputNumber`

- **Props**: `modelValue`, `min`, `max`, `step`, `precision`, `size`, `disabled`, `readonly`, `controls`.
- **Events**: `update:modelValue`, `change`, `focus`, `blur`.

## `QCCheckbox` & `QCCheckboxGroup`

- **QCCheckbox Props**: `modelValue`, `value`, `label`, `disabled`, `indeterminate`, `size`.
- **QCCheckboxGroup Props**: `modelValue` (array), `disabled`, `size`, `direction`, `min`, `max`.

## `QCRadio` & `QCRadioGroup`

- **QCRadio Props**: `modelValue`, `value`, `label`, `disabled`, `size`, `name`.
- **QCRadioGroup Props**: `modelValue`, `disabled`, `size`, `direction`, `variant` (`'default' | 'button'`), `name`.

## `QCSwitch`

- **Props**: `modelValue`, `activeValue`, `inactiveValue`, `activeText`, `inactiveText`, `disabled`, `loading`, `size`.

## `QCSelect`

- **Props**: `modelValue`, `options` (`QCSelectOption[]`), `multiple`, `searchable`, `clearable`, `disabled`, `placeholder`, `size`, `status`, `emptyText`, `maxTagCount`.
- **Events**: `update:modelValue`, `change`, `visible-change`, `clear`.

## `QCSlider`

- **Props**: `modelValue`, `min`, `max`, `step`, `disabled`, `showTooltip`, `showStops`, `marks`.

## `QCForm` & `QCFormItem`

- **QCForm Props**: `model`, `rules` (`QCFormRules`), `labelWidth`, `labelPosition` (`'left' | 'right' | 'top'`), `size`, `disabled`, `inline`.
- **QCForm Expose**: `validate()`, `validateField(prop)`, `resetFields()`, `clearValidate(props?)`.
- **QCFormItem Props**: `label`, `prop`, `required`, `help`, `error`, `rules`.
