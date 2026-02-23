let num1= Number(prompt("qual sua nota?"))
let num2 = Number(prompt("qual sua nota?"))
let num3= Number(prompt("qual sua nota?"))
let num4 = Number(prompt("qual sua nota?"))
let media =(num1+num2+num3+num4)/4
if (media >= 7){
    alert(`Sua media é ${media} , Esta aprovado`)
}else{
    alert (`sua media é ${media} , não esta aprovado`)
}