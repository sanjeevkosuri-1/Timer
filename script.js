var ctime=document.querySelector("#cTime")
var cdate=document.querySelector("#cDate")
var cday=document.querySelector("#cDay")

function clock1(){
    let hr,m,s,status;
    setInterval(()=>{ 
        let cdates= new Date().toLocaleDateString();
           cdate.innerHTML=cdates  
        let cdays=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"]  
        let cdays2=cdays[new Date().getDay()]
        cday.innerHTML=cdays2
     
        hr=new Date().getHours();
        m=new Date().getMinutes();
        s=new Date().getSeconds();
        status= hr < 12 ? "AM" :"PM";
        hr=hr<=9 ?'0'+hr:hr
        s=s<=9 ?'0'+s:s
        m=m<=9 ?'0'+m:m
        let str=`${hr} : ${m} : ${s} ${status}`
       
        ctime.innerHTML=str

    },1000)

}
clock1()