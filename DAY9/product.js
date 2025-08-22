const con = document.getElementById('container')
const arr=[ "./asset/795679.jpg",
"./795680.jpg",
"./795682.jpg",
"./795674.jpg",


];
const img = document.getElementsByClassName("img")
console.log(img);
let i=0;
let changeimg1 =() => {
     img[i].classList.remove("active")
    i++;
    if(i==5)
    {
        i=0;
    }
    img[i].classList.add("active")
    con.style.backgroundImage=`url(${arr[i]})`;
   
}
let changeimg2 =() => {
    i--;
    if(i==-1)
    {
        i=4;
    }
    con.style.backgroundImage=`url (${arr[i]})`
}
let change =(a)=>{
    con.style.backgroundImage=`url (${arr[a]})`
}
setnterval(() => {
  changeImg1();
 }, 2000)