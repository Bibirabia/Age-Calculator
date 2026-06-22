let btnAge = document.getElementById('btn');
let birthDay = document.getElementById('birthday');
let paraAge = document.getElementById('result')

function calculateAge(){
    let birthdayValue = birthDay.value;
    if (birthdayValue === '') {
        alert('please enter your birthday');
    } else {
        let age = getAge(birthdayValue);
        paraAge.innerText = `Your age is ${age} ${age > 1 ? "years" : "years"} old`;
    
    }
}  

function getAge(birthdayValue){
    let currentDate = new Date();
    let birthdayDate = new Date(birthdayValue);
    let age = currentDate.getFullYear() - birthdayDate.getFullYear();
    let month = currentDate.getMonth()  - birthdayDate.getMonth();

    if (
        month < 0 || 
        (month === 0 && currentDate.getDate() < birthdayDate.getDate())

    ) {
        age--;
    }

    return age;

}

btnAge.addEventListener('click', calculateAge);