import {Field,upload} from '../config/event'
export const count=(v:string,u:'lines'|'words')=>u==='lines'?v.split('\n').filter(l=>l.trim()).length:v.trim().split(/\s+/).filter(Boolean).length
export function validateField(f:Field,v:string=''):string{
  if(f.type==='files')return ''
  if(f.required&&!v.trim())return 'Ce champ est obligatoire.'
  if(f.unit&&v.trim()){const n=count(v,f.unit),l=f.unit==='lines'?'lignes':'mots'
    if(f.min&&n<f.min)return `Minimum ${f.min} ${l} (actuellement ${n}).`
    if(f.max&&n>f.max)return `Maximum ${f.max} ${l} (actuellement ${n}).`}
  return ''}
export function checkImage(file:File,current:number):string{
  if(current>=upload.max)return `Maximum ${upload.max} images.`
  if(!upload.types.includes(file.type))return `${file.name} : format non accepté (JPG, PNG, WEBP).`
  if(file.size>upload.maxBytes)return `${file.name} : dépasse 1 Mo.`
  return ''}
