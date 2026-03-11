const urlcontrol=document.getElementById("url");
const titlecontrol=document.getElementById("title");
const photoform=document.getElementById("photoform");
const albumIdcontrol=document.getElementById("albumId");
const photocontainer=document.getElementById("photocontainer");
const updatebtn=document.getElementById("updatebtn");
const addbtn=document.getElementById("addbtn");


const BASE_URL =`https://jsonplaceholder.typicode.com`;
const POST_URL=`${BASE_URL}/photos`;


let PhotoArr=[]
function snackbar(msg,icon){
    Swal.fire({
        title:msg,
        icon:icon,
        timer:2500
    })
}
function submithandler(eve){
    eve.preventDefault();
    let photo_obj={
        title:titlecontrol.value,
        url:urlcontrol.value,
        albumId:albumIdcontrol.value
    }
    photoform.reset();
    console.log(photo_obj);
    let xhr=new XMLHttpRequest();
    xhr.open("POST",POST_URL,true);
    xhr.send(JSON.stringify(photo_obj));
    xhr.onload=function(){
        if(xhr.status>=200 && xhr.status<=299){
            let resid=JSON.parse(xhr.response);
            let col=document.createElement("div");
            col.className="col-md-4 mb-4";
            col.id=resid.id;
            col.innerHTML=`<div class="card h-100">
          <div class="card-header">
            <h3>${photo_obj.title}</h3>
          </div>
          <div class="card-body">
            <img src="${photo_obj.url}" onerror="this.src='https://picsum.photos/300/200'" class="img-fluid" alt="">
          </div>
          <div class="card-footer d-flex justify-content-between">
            <button onclick="onedit(this)" class="btn btn-sm btn-primary">Edit</button>
            <button onclick="onremove(this)" class="btn btn-sm btn-danger">remove</button>
          </div>
        </div>`
        photocontainer.prepend(col);
        snackbar("the new photo added succesfully","success");
        }
    }
}


fetchdata()
function fetchdata(){
    let xhr=new XMLHttpRequest();
    xhr.open("GET",POST_URL,true);
    xhr.send();
    xhr.onload=function(){
        if(xhr.status>=200 && xhr.status<=299){
            PhotoArr=JSON.parse(xhr.response);
            templating(PhotoArr.slice(0,30));
        }
    }
}

function templating(arr){
    let result=""
    for(let i=arr.length-1;i>=0;i--){
        result+=` <div class="col-md-4 mb-4" id="${arr[i].id}">
        <div class="card h-100">
          <div class="card-header">
            <h3>${arr[i].title}</h3>
          </div>
          <div class="card-body">
            <img src="${arr[i].url}" onerror="this.src='https://picsum.photos/300/200'" class="img-fluid" alt="">
          </div>
          <div class="card-footer d-flex justify-content-between">
            <button onclick="onedit(this)" class="btn btn-sm btn-primary">Edit</button>
            <button onclick="onremove(this)" class="btn btn-sm btn-danger">remove</button>
          </div>
        </div>
      </div> `
      
    }
    photocontainer.innerHTML=result;
}

function onremove(eve){
    let REMOVE_ID=eve.closest(".col-md-4").id;
    
    let getconfirm=confirm(`u want to remove it with id ${REMOVE_ID}`);
    if(getconfirm){
     let REMOVE_URL=`${BASE_URL}/photos/${REMOVE_ID}`;
     let xhr=new XMLHttpRequest();
     xhr.open("DELETE",REMOVE_URL,true);
     xhr.send();
     xhr.onload=function(){
        eve.closest(".col-md-4").remove();
        snackbar(`the photo  is deleted successfully`,"success");
     }
     
    }
}

function onedit(eve){
    let EDIT_ID=eve.closest(".col-md-4").id;
    localStorage.setItem("EDIT_ID",EDIT_ID);
    let EDIT_URL=`${BASE_URL}/photos/${EDIT_ID}`;
    let xhr=new XMLHttpRequest();
    xhr.open("GET",EDIT_URL,true);
    xhr.send();
    xhr.onload=function(){
        if(xhr.status>=200 && xhr.status<299){
            let EDIT_OBJ=JSON.parse(xhr.response);
            console.log(EDIT_OBJ)
        titlecontrol.value=EDIT_OBJ.title;
        urlcontrol.value=EDIT_OBJ.url;
        albumIdcontrol.value=EDIT_OBJ.albumId;
        addbtn.classList.add("d-none");
        updatebtn.classList.remove("d-none");
        }
        
    }
}
function onupdatefn(eve){
    let UPDATE_ID=localStorage.getItem("EDIT_ID");
    localStorage.removeItem("EDIT_ID");
    let UPDATE_OBJ={
        title:titlecontrol.value,
        url:urlcontrol.value,
        albumId:albumIdcontrol.value,
        id:UPDATE_ID
    }
    let xhr=new XMLHttpRequest();
    let UPDATE_URL=`${BASE_URL}/photos/${UPDATE_ID}`
    xhr.open("PATCH",UPDATE_URL,true);
    xhr.send(JSON.stringify(UPDATE_OBJ));
    xhr.onload=function(){
        if(xhr.status>=200 && xhr.status<=299){
            let col=document.getElementById(UPDATE_ID);
            let h3 = col.querySelector(".card-header h3");
            let img = col.querySelector("img");
            h3.innerText = UPDATE_OBJ.title;
            img.src = UPDATE_OBJ.url;
            photoform.reset();
            updatebtn.classList.add("d-none");
            addbtn.classList.remove("d-none");
            snackbar(`the photo is updated successfully with id ${UPDATE_ID}`,"success")

        }
    }
}

updatebtn.addEventListener("click",onupdatefn)
photoform.addEventListener("submit",submithandler)