var ctime=document.querySelector("#ctime")
setInterval(()=>{
    let hr,min,sec,status
    let dobj=new Date()
    hr=dobj.getHours()
    min=dobj.getMinutes()
    sec=dobj.getSeconds()
    status=hr<12 ? 'AM ' : 'PM'
    hr=hr%12
    hr=hr < 10 ? `0${hr}` : hr
    min=min<10 ? `0${min}` : min
    sec=sec<10 ? `0${sec}` : sec
    ctime.innerHTML=hr + ':' + min + ":" + sec +" " + status;
    

})