export type Status = 'confirmado' | 'previsto' | 'opcional' | 'pendiente';
export interface TimelineActivity { time:string; title:string; place:string; duration:string; note?:string; status:Status; priority?:1|2|3 }
export interface Photo { src:string; alt:string; caption?:string; objectPosition?:string }
export interface Town { name:string; description:string; highlights:string[]; parking?:string; walk?:string[]; coverImage?:Photo; gallery?:Photo[] }
export interface TripDay { day:string; date:string; title:string; tagline:string; towns:Town[]; drive:string; activities:TimelineActivity[]; experience?:string; parkingIds?:string[]; accommodation:string; weatherPlan:string; trimPlan:string; coverImage?:Photo }
export interface Parking { id:string; day:string; town:string; name:string; address?:string; price:string; hours?:string; spaces?:string; distance?:string; transport?:string; notes:string; alternative?:string; mapQuery:string; officialUrl?:string }
export interface Restaurant { town:string; name?:string; status:string }
export interface Experience { title:string; town:string; status:string }
export interface Reservation { id:string; category:string; item:string; detail:string; status:Status; day?:string }
export interface BudgetItem { category:string; label:string; amount:number; state:'confirmado'|'estimado'|'pendiente' }
export interface ChecklistItem { id:string; category:string; text:string }
