let x= 4;
let y= 3;
let z= x+y;
console.log(z)
// let a = 0
// let b = 0
let name,fName,sName, lName;
firstName = 'ADEPOJU ';
const surName = 'Folashade ';
lastName = 'Adeyinka';
// result = firstName +" " +" " + surName;
const result = firstName+surName+lastName;
const answer = result
console.log(result)

const header = 'This is javascript'
const word = header.toUpperCase()

const process = document.getElementById('topic')

// let nan = prompt('what is your name',)
// alert (`my name is ${nan}`)
// " \t \n" - 2 
 
function myFunction() {
    let x = document.getElementById('nameBy')
    let y = document.getElementById('error')
    if(x.value===''){
        y.innerText='This feild is empty'
    }
    else{
       y.innerHTML=`<span style="color: blue">
       <i class="fa-solid fa-circle-check"></i>Successful ${x.value}</span>`; 
    }

}
function book(){
     let a,b,result
     a = 0,b = 101
    result = a && b
    return result

}
console.log(book())
// LOOPING FUNCTION
function cat(){
    let i = 5;
    while(i < 10){
        console.log(i)
        i++
    }
}
cat()

function tomiwa(){
    for(let e = 6; e > 3; e--){
        console.log(e)
    }
}
tomiwa()

function office(){
        let e,f,hour
        e=4,f=5
        hour=e||f
       return hour 
}
console.log(office())
function work(g,r,result){
    result= g || r;
    return result
}
console.log(work(4,5))

