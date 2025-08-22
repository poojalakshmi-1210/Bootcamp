const con = document.getElementById('container')
const arr=[ "./asset/img2.jpg",
"./asset/1752211.jpg",
"./asset/1966480.jpg",
"./asset/2086922.jpg",
"./asset/2086940.jpg",

]
let i=0;
let changeimg1 =() => {
    i++;
    if(i==5)
    {
        i=0;
    }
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