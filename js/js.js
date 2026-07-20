let nav_btn = document.querySelector(".nav_btn");
let nav_btn2 = document.querySelector(".nav_btn2");
let exampleModal = document.querySelector("#exampleModal");
let fname = document.getElementById("fname");
let full_name_inp = document.querySelector(".full_name_inp");
let phone_number_inp = document.querySelector(".phone_number_inp");
let pnumber = document.querySelector("#pnumber");
let add_btn = document.querySelector("#add_btn");
let email_inp = document.querySelector("#email_inp");
let address_inp = document.querySelector("#address_inp");
let select_inp = document.querySelector("#select_inp");
let notes = document.querySelector("#notes");
let fav = document.querySelector("#fav");
let emergency = document.querySelector("#emergency");
let cardt2 = document.querySelector(".cardt2");
let crd = document.querySelector("#crd");
let all_cont = document.querySelector("#all_cont");
let ll_contact = document.querySelector("#ll_contact");
let search_inp = document.querySelector("#search_inp");


let current_index;

// regex name
full_name_inp.addEventListener("keyup", function () {
  let regex = /^[A-Za-z\s]{2,50}$/;
  if (regex.test(full_name_inp.value)) {
    fname.innerHTML = "";
  } else if (full_name_inp.value == "") {
    fname.innerHTML = "";
  } else {
    fname.innerHTML =
      "Name should contain only letters and spaces (2-50 characters)";
  }
});

// regex phone number
phone_number_inp.addEventListener("keyup", function () {
  let regex = /^01[0125][0-9]{8}$/;
  if (regex.test(phone_number_inp.value)) {
    pnumber.innerHTML = "";
  } else if (phone_number_inp.value == "") {
    pnumber.innerHTML = "";
  } else {
    pnumber.innerHTML = "Please enter a valid Egyptian phone number";
  }
});
var names_list;

if(localStorage.getItem("contacts") !==null){
    names_list = JSON.parse( localStorage.getItem("contacts"));
     display();
}else{
    names_list = [];
   
}

// Add function
add_btn.onclick = add_names;

function add_names() {
  let name = {
    full_name: full_name_inp.value,
    number: phone_number_inp.value,
    email: email_inp.value,
    address: address_inp.value,
    select: select_inp.value,
    notes_text: notes.value,
    fav_check: fav.checked,
    emergency_check: emergency.checked,
  };
  if (add_btn.innerHTML === "Update") {
    names_list.splice(current_index, 1, name);
    add_btn.innerHTML = "✔ Save Contact";
    Swal.fire({
      title: "Updated!",
      text: "Contact Updated successfully.",
      icon: "success",
      confirmButtonText: "OK",
    });
  } else {
    names_list.push(name);
    Swal.fire({
      title: "Added!",
      text: "Contact added successfully.",
      icon: "success",
      confirmButtonText: "OK",
    });
  }

  display();
  reset();
}

// clear all inputs (reset)
function reset() {
  full_name_inp.value = "";
  phone_number_inp.value = "";
  email_inp.value = "";
  address_inp.value = "";
  select_inp.value = "";
  notes.value = "";
  fav.checked = false;
  emergency.checked = false;
}

// display function

function display() {
  cartoona = "";
  for (let i = 0; i < names_list.length; i++) {
    cartoona += `
            <div class="col-12 col-lg-6 ">
                <div class="border rounded-2 p-3 cardt">
                      <div class="top_icon d-flex gap-3 align-items-center">
                          <span
                              style="background-color: blue;border-radius: 10px;padding:15px 20px;color: white;">${names_list[i].full_name.charAt(0).toUpperCase()}</span>
                          <div class="">
                              <span>${names_list[i].full_name}</span>
                              <div class="d-flex gap-1 align-items-center">
                                  <i class="fa-solid fa-phone d-flex align-items-center justify-content-center"
                                      style="font-size: 12px;color: blue;background-color: #DBEAFE;padding: 10px;width: 15px;height: 15px;border-radius: 5px;"></i>
                                  <span>${names_list[i].number}</span>
                              </div>
                          </div>
                      </div>
                      <div class="py-1">
                          <div class="d-flex gap-1 align-items-center">
                              <i class="fa-regular fa-envelope d-flex align-items-center justify-content-center"  style="font-size: 12px;color:#7F22FE;background-color:#EDE9FE;padding: 10px;width: 15px;height: 15px;border-radius: 5px;"></i>
                              <span>${names_list[i].email}</span>
                          </div>
                      </div>
                    <div class="py-1">
                          <div class="d-flex gap-1 align-items-center">
                              <i class="fa-solid fa-location-dot d-flex align-items-center justify-content-center"  style="font-size: 12px;color:#009966;background-color:#D0FAE5;padding: 10px;width: 15px;height: 15px;border-radius: 5px;"></i>
                              <span>${names_list[i].address}</span>
                          </div>
                      </div>  
                      <div class="py-1">
                          <span style="color:#2C9B59;margin-left: 5px;font-size: 12px;background-color: #DCFCE7;padding: 5px 10px;border-radius: 5px;">friends</span>
                          <span style="color: #EC003F;margin-left: 5px;font-size: 12px;background-color: #FFF1F2;padding: 5px 10px;border-radius: 5px;"><i class="fa-solid fa-heart-pulse" style="color:#EC003F;"></i>Emergency</span>
                      </div>
                      <div class="footer_card pt-4">
                          <div class="left">
                             <a href=""><i class="fa-solid fa-phone d-flex align-items-center justify-content-center"  style="font-size: 12px;color:#009966;background-color:#D0FAE5;padding: 15px;width: 20px;height: 20px;border-radius: 5px;"></i></a>
                             <a href=""><i class="fa-regular fa-envelope d-flex align-items-center justify-content-center"  style="font-size: 12px;color:#7F22FE;background-color:#EDE9FE;padding: 15px;width: 20px;height: 20px;border-radius: 5px;"></i></a>
                          </div>
                          <div class="right">
                             <a href=""><i class="fa-solid fa-star d-flex align-items-center justify-content-center"  style="font-size: 12px;color:#FFB900;background-color:#FEF3C6;padding: 15px;width: 20px;height: 20px;border-radius: 5px;"></i></a>
                             <a href=""><i class="fa-solid fa-heart-pulse d-flex align-items-center justify-content-center"  style="font-size: 12px;color:#FF2056;background-color:#FFE4E6;padding: 15px;width: 20px;height: 20px;border-radius: 5px;"></i></a>
                             <i data-bs-toggle="modal" data-bs-target="#exampleModal" onclick=update(${i}) class="fa-solid card_bot_icon fa-pen d-flex align-items-center justify-content-center"  style="font-size: 12px;color:gray;padding: 15px;cursor: pointer;;width: 20px;height: 20px;border-radius: 5px;"></i>
                             <i onclick=del(${i}) class="fa-solid card_bot_icon fa-trash d-flex align-items-center justify-content-center"  style="font-size: 12px;color:gray;padding: 15px;cursor: pointer;;width: 20px;height: 20px;border-radius: 5px;"></i>
                          </div>
                          
                      </div>
                </div>
        </div>


        `;
  }
  cardt2.innerHTML = cartoona;
  localStorage.setItem("contacts",JSON.stringify(names_list))
  add_total();
  if (names_list.length == 0) {
    crd.classList.add("open");
    crd.classList.remove("close");
  } else {
    crd.classList.remove("open");
    crd.classList.add("close");
  }
}




if (names_list.length == 0) {
  crd.classList.add("open");
  crd.classList.remove("close");
} else {
  crd.classList.remove("open");
  crd.classList.add("close");
}

function add_total() {
  all_cont.innerHTML = names_list.length;
  all_contact.innerHTML = names_list.length;

}

// delete
function del(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${names_list[index].full_name}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      names_list.splice(index, 1);
      localStorage.setItem("contacts",JSON.stringify(names_list))
      display();

      Swal.fire({
        title: "Deleted!",
        text: "Contact has been deleted.",
        icon: "success",
      });
    }
  });
}

// update
function update(index) {
  current_index = index;
  full_name_inp.value = names_list[index].full_name;
  phone_number_inp.value = names_list[index].number;
  email_inp.value = names_list[index].email;
  address_inp.value = names_list[index].address;
  select_inp.value = names_list[index].select;
  notes.value = names_list[index].notes_text;
  fav.checked = names_list[index].fav_check;
  emergency.checked = names_list[index].emergency_check;
  add_btn.innerHTML = "Update";
}



// local storage

// localStorage.setItem("contacts",JSON.stringify(names_list))


// search

search_inp.onkeyup = search;
function search(){
  cartoona = "";
  for(let i=0;i< names_list.length;i++){
    if(names_list[i].full_name.includes(search_inp.value) | names_list[i].number.includes(search_inp.value) | names_list[i].email.includes(search_inp.value)){
    cartoona += `
            <div class="col-12 col-lg-6 ">
                <div class="border rounded-2 p-3 cardt">
                      <div class="top_icon d-flex gap-3 align-items-center">
                          <span
                              style="background-color: blue;border-radius: 10px;padding:15px 20px;color: white;">${names_list[i].full_name.charAt(0).toUpperCase()}</span>
                          <div class="">
                              <span>${names_list[i].full_name}</span>
                              <div class="d-flex gap-1 align-items-center">
                                  <i class="fa-solid fa-phone d-flex align-items-center justify-content-center"
                                      style="font-size: 12px;color: blue;background-color: #DBEAFE;padding: 10px;width: 15px;height: 15px;border-radius: 5px;"></i>
                                  <span>${names_list[i].number}</span>
                              </div>
                          </div>
                      </div>
                      <div class="py-1">
                          <div class="d-flex gap-1 align-items-center">
                              <i class="fa-regular fa-envelope d-flex align-items-center justify-content-center"  style="font-size: 12px;color:#7F22FE;background-color:#EDE9FE;padding: 10px;width: 15px;height: 15px;border-radius: 5px;"></i>
                              <span>${names_list[i].email}</span>
                          </div>
                      </div>
                    <div class="py-1">
                          <div class="d-flex gap-1 align-items-center">
                              <i class="fa-solid fa-location-dot d-flex align-items-center justify-content-center"  style="font-size: 12px;color:#009966;background-color:#D0FAE5;padding: 10px;width: 15px;height: 15px;border-radius: 5px;"></i>
                              <span>${names_list[i].address}</span>
                          </div>
                      </div>  
                      <div class="py-1">
                          <span style="color:#2C9B59;margin-left: 5px;font-size: 12px;background-color: #DCFCE7;padding: 5px 10px;border-radius: 5px;">friends</span>
                          <span style="color: #EC003F;margin-left: 5px;font-size: 12px;background-color: #FFF1F2;padding: 5px 10px;border-radius: 5px;"><i class="fa-solid fa-heart-pulse" style="color:#EC003F;"></i>Emergency</span>
                      </div>
                      <div class="footer_card pt-4">
                          <div class="left">
                             <a href=""><i class="fa-solid fa-phone d-flex align-items-center justify-content-center"  style="font-size: 12px;color:#009966;background-color:#D0FAE5;padding: 15px;width: 20px;height: 20px;border-radius: 5px;"></i></a>
                             <a href=""><i class="fa-regular fa-envelope d-flex align-items-center justify-content-center"  style="font-size: 12px;color:#7F22FE;background-color:#EDE9FE;padding: 15px;width: 20px;height: 20px;border-radius: 5px;"></i></a>
                          </div>
                          <div class="right">
                             <a href=""><i class="fa-solid fa-star d-flex align-items-center justify-content-center"  style="font-size: 12px;color:#FFB900;background-color:#FEF3C6;padding: 15px;width: 20px;height: 20px;border-radius: 5px;"></i></a>
                             <a href=""><i class="fa-solid fa-heart-pulse d-flex align-items-center justify-content-center"  style="font-size: 12px;color:#FF2056;background-color:#FFE4E6;padding: 15px;width: 20px;height: 20px;border-radius: 5px;"></i></a>
                             <i data-bs-toggle="modal" data-bs-target="#exampleModal" onclick=update(${i}) class="fa-solid card_bot_icon fa-pen d-flex align-items-center justify-content-center"  style="font-size: 12px;color:gray;padding: 15px;cursor: pointer;;width: 20px;height: 20px;border-radius: 5px;"></i>
                             <i onclick=del(${i}) class="fa-solid card_bot_icon fa-trash d-flex align-items-center justify-content-center"  style="font-size: 12px;color:gray;padding: 15px;cursor: pointer;;width: 20px;height: 20px;border-radius: 5px;"></i>
                          </div>
                          
                      </div>
                </div>
        </div>


        `;
  }
  cardt2.innerHTML = cartoona;
    
  }
}
