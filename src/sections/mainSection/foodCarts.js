import { foodCart } from "../../components/foodCarts";
import { cartViewModal } from "../../components/modal";
import { foodCartItem } from "../../data/data,js";


let foodCartsHeader =  `<h2 class="text-4 font-[500] py-3 mt-4">Food & Drinks</h2>`;

 let foodCartData = foodCartItem.map(function(item){
    return foodCart(item);
 })

let foodCartItemContainer = ` <div class="grid grid-cols-4 gap-3.5 mt-[30px]">

${foodCartData.join("")}

        </div>`;

 let foodCartSectionElements = foodCartsHeader + foodCartItemContainer;

 let modalSection = document.getElementById ('modalSection');
 
let foodCartSection = document.getElementById('foodCartSection');
 
// add modal ;
foodCartSection.addEventListener('click', function (event) {
   let targetFoodItemId = event.target.getAttribute('data-food_id');

let targetFoodItemObj = foodCartItem.find(function (item) {
   return item.id == targetFoodItemId; 
   })
     console.log(targetFoodItemObj);



   let classNameCheck = event.target.classList.contains('foodCartItem')
   if (classNameCheck == true) {
     modalSection.innerHTML = cartViewModal(targetFoodItemObj);
   }
   
})

// remove modal ;
modalSection.addEventListener('click', function (event) {
   let classNameCheck = event.target.classList.contains("closeModal");
   if (classNameCheck == true) {
      modalSection.innerHTML = "";
  }
  
 })


 
 export default foodCartSectionElements;