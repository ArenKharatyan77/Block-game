document.addEventListener('DOMContentLoaded', function(){
    // debugger;
    var flag;
    var chisht=true;
     var timer=2500//set intervalin talis enq popoxakanov yntrvac jamanak
     let box=document.querySelector('.container')
     let time = setInterval(function(){
     let arr = document.querySelectorAll('div')
     let random = 1 + Math.floor(Math.random() * 9)
     let obj = document.getElementById('block' + random)//////////////
     var back = document.querySelector('.background_color')
     if (back != null) {
      document.querySelector(".background_color").classList.remove('background_color')
     }
     obj.classList.toggle('background_color')
  }, timer)

    // debugger;

let a1 = document.querySelectorAll('.box');
let arr2 = Array.from(a1)
console.log(arr2)

arr2.forEach(function(item){

    // debugger;

item.addEventListener('click',function(){
  clearInterval(time);
    // timer=timer-50;
     let back2 = document.querySelector('.background_color')

  if (item!=back2) {
        let point2 = localStorage.getItem("points");
        if (point2 == null) {
          point2 = 0;
        }else{
          point2--;
          if (point2==-20) {
            alert('you loser')
            close()
          }
        }
    // console.log(point2--)
        localStorage.setItem('points',point2)
        document.querySelector('.points').innerHTML = localStorage.getItem('points')


  }
    time = setInterval(function () {
      let arr = document.querySelectorAll('div')
     let random = 1 + Math.floor(Math.random() * 9)
     let obj = document.getElementById('block' + random)
     var back = document.querySelector('.background_color')
     if (back != null) {
      document.querySelector(".background_color").classList.remove('background_color')

    // debugger;

     }
     obj.classList.toggle('background_color')
   }, timer)
     let back = document.querySelector('.background_color')
  if (item === back ) {
        let point = localStorage.getItem("points");
        if (point == null) {
          point = 1;
        }else{
          point++;
        }
        localStorage.setItem('points',point)
        document.querySelector('.points').innerHTML = localStorage.getItem('points')
          timer=timer-50;
          console.log(timer)
          if (timer==0) {
            box.style.display="none"
            alert('finish')
          }
      }
          })

      })
 })



// Payman petqa eli drvi axper vor ete en bloky vorin 
// vor sxmel es ed pahin mer drac klasic uni ed depqm menak aragana



///true false ov petq a arvi 