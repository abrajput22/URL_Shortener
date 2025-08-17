let form=document.querySelector("#shorten-form");
let btn=document.querySelector("#btn");

/*
form.addEventListener("submit",async (event)=>{
        event.preventDefault();
        console.log("run of js ");
        let formdata=new FormData(event.target);
        let url=formdata.get('url');
        let shortcode=formdata.get('shortcode');
        console.log(`url,js:  ${url}  ${shortcode}`);
        try{
        let response=await fetch("/shorten",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify( {url,shortcode} )       
        }); 
        if(response.ok){
            alert("form submitted successfully");
        }
        else{
            let errmessage=await response.text();
            alert(errmessage);
        }
        }catch(err){
           console.log("error in fetching post from form to /shorten url");
        }

        try{
         let response2=await fetch('/links');
         let links=await response2.json();
         const list=document.querySelector("#shortend-urls");
         list.innerHTML="";
         for(const [shortcode,url] of Object.entries(links)){
            const li=document.createElement("li");
            let truncurl=url.length>=30?`${url.slice(0,30)}...`:url;
            li.innerHTML=`<a href="/${shortcode}" target="_blank">
            ${window.location.origin}/${shortcode}</a>- ${truncurl} `;
            list.appendChild(li);
         }
        }catch(err){

        }
});

*/


