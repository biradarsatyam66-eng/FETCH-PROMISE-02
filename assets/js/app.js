const cl = console.log;

const BASE_URL = 'https://for-crud-13bdf-default-rtdb.asia-southeast1.firebasedatabase.app'

const POST_URL = `${BASE_URL}/posts.json`

const PostForm = document.getElementById('PostForm');
const titleControl = document.getElementById('title');
const bodyControl = document.getElementById('body');
const userIdControl = document.getElementById('userId');
const  postContainer = document.getElementById('postContainer');
const addbtn = document.getElementById('addbtn');
const uptbtn = document.getElementById('uptbtn');
const spinner = document.getElementById('spinner');


let PostArr = [];

function snackbar(msg,icon){
     Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    })
}


function Createposts(arr){
    let result = ''
    arr.forEach(post => {
        result+=`
        <div class="col-md-4 mb-3" id='${post.id}'>
                    <div class="card h-100">
                        <div class="card-header">
                            <h3>${post.title}</h3>
                        </div>

                        <div class="card-body">
                            <p>${post.body}</p>
                        </div>

                        <div class="card-footer d-flex justify-content-between">
                            <button onclick='onEdit(this)' class="btn btn-primary btn-sm">Edit</button>
                            <button onclick='onDelete(this)' class="btn btn-danger btn-sm">Delete</button>
                        </div>
                    </div>
                </div>
        `
    });
    postContainer.innerHTML = result;
}

function fetchPost(){
    fetch(POST_URL,{
        method: 'GET',
        body: null,
        header:{
            'content-type':'application/json',
            Auth:'TOKEN LS'
        }
    })
    .then(res=>{
        if(res.ok){
            return res.json()
        }
    })
    .then(res=>{
        for (const key in res) {
            res[key].id = key
            PostArr.unshift(res[key])
            Createposts(PostArr);
        }
    })
    .catch(err=>{
        snackbar(err,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
};
fetchPost();


function onPostSubmit(eve){
    eve.preventDefault();

    let NEW_POST = {
        title: titleControl.value,
        body: bodyControl.value,
        userId: userIdControl.value
    }

    spinner.classList.remove('d-none');

    fetch(POST_URL,{
        method: 'POST',
        body: JSON.stringify(NEW_POST),
        headers:{
            'content-type':'application/json',
            Auth : 'TOKEN LS'
        }
    })
    .then(res=>{
        if(res.ok){
            return res.json()
        }
    })
    .then(res=>{
        NEW_POST.id = res.name;
        SingleCardPost(NEW_POST)
        PostForm.reset()
    })
    .catch(err=>{
        snackbar(err,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
}

function SingleCardPost(obj){
    let col = document.createElement('div')
    col.className = "col-md-4 mb-3"
    col.id = obj.id
    col.innerHTML = `
    <div class="card h-100">
        <div class="card-header">
            <h3>${obj.title}</h3>
        </div>

        <div class="card-body">
            <p>${obj.body}</p>
        </div>

        <div class="card-footer d-flex justify-content-between">
            <button onclick='onEdit(this)' class="btn btn-primary btn-sm">Edit</button>
            <button onclick='onDelete(this)' class="btn btn-danger btn-sm">Delete</button>
        </div>
    </div>
    `
    postContainer.prepend(col);
};

function onEdit(eve){
    let Edit_Id = eve.closest('.col-md-4').id;
    localStorage.setItem('Edit_Id', Edit_Id)

    let Edit_URL = `${BASE_URL}/posts/${Edit_Id}.json`

    spinner.classList.remove('d-none')

    fetch(Edit_URL,{
        method: 'GET',
        body: null,
        headers:{
            'content-type':'application/json',
            Auth:'TOKEN LS'
        }
    })
    .then(res=>{
        if(res.ok){
            return res.json()
        }
    })
    .then(res=>{
        titleControl.value = res.title;
        bodyControl.value = res.body;
        userIdControl.value = res.userId;

        PostForm.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });

        addbtn.classList.add('d-none');
        uptbtn.classList.remove('d-none');
    })
    .catch(err=>{
        snackbar(err,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
}

function onPostUpdate(){
    let Update_id = localStorage.getItem('Edit_Id')

    let Update_url = `${BASE_URL}/posts/${Update_id}.json`

    let Update_obj = {
        title: titleControl.value,
        body: bodyControl.value,
        userId: userIdControl.value,
        id: Update_id
    }
    spinner.classList.remove('d-none')

    fetch(Update_url,{
        method: 'PATCH',
        body: JSON.stringify(Update_obj),
        headers:{
            'content-type':'application/json',
            Auth: 'TOKEN LS'
        }
    })
    .then(res=>{
        if(res.ok){
            return res.json()
        }
    })
    .then(res=>{
        let col = document.getElementById(Update_id)
        col.querySelector('.card-header h3').innerHTML = Update_obj.title;
        col.querySelector('.card-body p').innerHTML = Update_obj.body;

        col.scrollIntoView({
            behavior:'smooth',
            block:'center'
        })

        PostForm.reset();

        addbtn.classList.remove('d-none');
        uptbtn.classList.add('d-none');
    })
    .catch(err=>{
        snackbar(err,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
};

function onDelete(eve){
        Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
    }).then((result) => {
    if (result.isConfirmed) {
        spinner.classList.remove('d-none')

        let Delete_id = eve.closest('.col-md-4').id;

        let Delete_url = `${BASE_URL}/posts/${Delete_id}.json`

        fetch(Delete_url,{
            method: "DELETE",
            body: null,
            headers:{
                'content-type':'application/json',
                Auth:'TOKEN LS'
            }
        })
        .then(res=>{
            if(res.ok){
                return res.json()
            }
        })
        .then(res=>{
            eve.closest('.col-md-4').remove()
        })
        .catch(err=>{
            snackbar(err,'error')
        })
        .finally(()=>{
            spinner.classList.add('d-none')
        })
    }
});
};









PostForm.addEventListener('submit',onPostSubmit);
uptbtn.addEventListener('click',onPostUpdate);