let number = prompt("Nhập một số:");
number = Number(number);

if (number % 2 === 0) {
    console.log(number + " là số chẵn. ");
}else{
    console.log(number + " là số lẻ. ");
}