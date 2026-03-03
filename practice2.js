array1=[];
let i= 1;

while (i <=20){
    array1.push(i);

    i++;

}
console.log(array1);

for (let i = 0; i < array1.length; i++) {
    console.log(array1[i]);
}
for (let i = 0; i < array1.length; i++) {

    if (array1[i] % 2 === 0) {
        continue; 
    }
    console.log(array1[i]); 
}
for (let i = 0; i < array1.length; i++) {
    if (array1[i] % 2 === 0) {
        if (array1[i] === 10) {
            break; 
        }
        continue; 
    }
    console.log(array1[i]);
}