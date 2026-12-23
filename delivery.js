// ეს პროგრამა ითვლის შეკვეთის მიტანის საფასურს.
// წევრებისთვის და 80 ლარის ან მეტი შეკვეთისთვის მიტანა უფასოა. 
// სხვა შემთხვევაში საფასურია 4 ლარი + თითოეულ კილომეტრზე 0.5 ლარი.

// data
const orderTotal = 62;
const distanceKm = 5;
const isMember = false;

// calculation
let deliveryFee = 4 + distanceKm * 0.5;

// decision
let isFreeDelivery

if (isMember === true|| orderTotal >= 80) {
    deliveryFee = 0;
    isFreeDelivery = true;
} else {
    isFreeDelivery = false;
}

// result 
if (isFreeDelivery) {
    console.log(`თქვენი შეკვეთის თანხაა ${orderTotal} ლარი. მიტანა უფასოა!`);
} else {
    console.log(`თქვენი შეკვეთის თანხაა ${orderTotal} ლარი.`);
    console.log(`\მიტანის საფასურია ${deliveryFee} ლარი.`);
}