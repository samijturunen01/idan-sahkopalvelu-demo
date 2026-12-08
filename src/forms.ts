/**
 * PROJECT FORM REGISTRY – the work request form (Yhteystiedot → #lomake). apps-script/Site.js
 * mirrors these fields (apps-script/site-sync.test.ts).
 */
import type { FormSpec } from './core/forms/types'

export const serviceOptions = [
  { value: 'asennus', label: 'Sähköasennus' },
  { value: 'keskus', label: 'Keskus tai sähkösaneeraus' },
  { value: 'vika', label: 'Vika tai korjaus' },
  { value: 'kiinteisto', label: 'Kiinteistö tai yritys' },
  { value: 'muu', label: 'Jokin muu sähkötyö' },
] as const

export const propertyOptions = [
  { value: 'omakotitalo', label: 'Omakotitalo' },
  { value: 'vapaa-ajan-asunto', label: 'Mökki tai vapaa-ajan asunto' },
  { value: 'maatila', label: 'Maatila' },
  { value: 'taloyhtio', label: 'Rivi- tai kerrostaloyhtiö' },
  { value: 'toimitila', label: 'Yritys tai toimitila' },
  { value: 'muu', label: 'Muu kohde' },
] as const

export const timingOptions = [
  { value: 'pian', label: 'Mahdollisimman pian' },
  { value: 'kuukauden-sisalla', label: 'Kuukauden sisällä' },
  { value: 'myohemmin', label: 'Myöhemmin tai joustavasti' },
] as const

export const workForm: FormSpec = {
  id: 'tarjouspyynto',
  fields: [
    { name: 'service', label: 'Mitä työ koskee?', type: 'radio', required: true, options: serviceOptions },
    { name: 'property', label: 'Kohde', type: 'select', required: true, options: propertyOptions },
    { name: 'location', label: 'Kohteen paikkakunta tai kylä', type: 'text', required: true, minLength: 2, maxLength: 120, autoComplete: 'address-level2' },
    { name: 'message', label: 'Kuvaile työ', type: 'textarea', required: true, minLength: 10, maxLength: 2000 },
    { name: 'timing', label: 'Toivottu ajankohta', type: 'select', options: timingOptions },
    { name: 'name', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'phone', label: 'Puhelinnumero', type: 'tel', required: true, maxLength: 30, autoComplete: 'tel' },
    { name: 'email', label: 'Sähköposti', type: 'email', maxLength: 120, autoComplete: 'email' },
  ],
}

export const forms: Record<string, FormSpec> = {
  tarjouspyynto: workForm,
}
