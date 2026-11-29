export type Status = 'confirmado' | 'previsto' | 'opcional' | 'pendiente';
export interface Activity { time:string; title:string; place:string; duration:string; note?:string; status:Status; priority?:1|2|3 }
export type TimelineActivity = Activity;
export interface Photo { src:string; alt:string; caption?:string; objectPosition?:string }
export interface Monument { id:string; name:string; priority:1|2|3; description?:string; photo?:Photo }
export interface WalkingStop { id:string; name:string; priority?:1|2|3 }
export interface TravelLeg { from:string; to:string; mode:'coche'|'a pie'|'tranvía'|'vuelo'; detail:string }
export interface Town { name:string; country?:'Francia'|'Alemania'; description:string; highlights:string[]; parking?:string; walk?:string[]; monuments?:Monument[]; coverImage?:Photo; gallery?:Photo[] }
export interface TripDay { id?:string; day:string; date:string; fullDate?:string; title:string; tagline:string; towns:Town[]; drive:string; activities:Activity[]; experience?:string; parkingIds?:string[]; reservationIds?:string[]; accommodation:string; weatherPlan:string; trimPlan:string; coverImage?:Photo; travelLegs?:TravelLeg[] }
export interface Parking { id:string; day:string; town:string; name:string; address?:string; price:string; hours?:string; spaces?:string; distance?:string; transport?:string; notes:string; alternative?:string; mapQuery:string; officialUrl?:string }
export interface Restaurant { town:string; name?:string; status:string }
export interface Experience { title:string; town:string; status:string }
export interface Reservation { id:string; category:string; item:string; detail:string; status:Status; day?:string }
export interface BudgetItem { category:string; label:string; amount:number; state:'confirmado'|'estimado'|'pendiente' }
export interface ChecklistItem { id:string; category:string; text:string }
