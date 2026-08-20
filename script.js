//JavaScript Date obyektindən istifadə edərək işçinin növbəti maaş alacağı tarixi hesablayan proqram yazın. 
//  Şərtlər:  Maaş hər ayın 15-i ödənilir. Proqram işlədildiyi günün tarixini new Date() ilə əldə etməlidir.
//  Əgər cari ayın 15-i hələ çatmayıbsa, növbəti maaş tarixi cari ayın 15-i olmalıdır. Əgər cari ayın 15-i keçibsə,
//  növbəti maaş tarixi növbəti ayın 15-i olmalıdır. Şənbə (6) və bazar (0) günləri nəzərə alınmalıdır: 
// Maaş tarixi şənbəyə düşərsə → cümə gününə keçirilsin. Maaş tarixi bazara düşərsə → cümə gününə keçirilsin. 
// Nəticədə tarix Azərbaycan formatında göstərilsin: 15.09.2026   bununizahli bir bir yaz 
const today=new Date();
const year=today.getFullYear();
const month =today.getMonth();
let salaryDate= new Date(year,month,15);

if(today.getDate()>15){
    salaryDate=new Date(year,month+1,15);
}

if(salaryDate.getDay===6){
    salaryDate.setDate(salaryDate.getDate()-1);
}
else if(salaryDate.getDay===0){
    salaryDate.setDate(salaryDate.getDate()-2);
}
console.log(salaryDate.toLocaleDateString("az-AZ"));