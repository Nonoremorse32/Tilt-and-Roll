// The workshop never advances on a clock. Only an intentional nap changes its phase.
export const isNight=s=>s.phase==='night'
export function normalizeCycle(s){
 s.phase=isNight(s)?'night':'day'
 s.dayNumber=Number.isSafeInteger(s.dayNumber)&&s.dayNumber>0?s.dayNumber:1
 return s
}
export function sleepCycle(s){
 normalizeCycle(s)
 if(isNight(s)){s.phase='day';s.dayNumber++}
 else s.phase='night'
 return s.phase
}
