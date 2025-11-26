import { foodCategory } from "../../components/category";
import { foodCategoryList } from "../../data/data,js";





let categoryHeader =  `<h1 class="text-4 font-[500] py-3">Explore Categories</h1>`;

let foodCategoryElem =  foodCategoryList.map(function(item){
            return foodCategory(item);
      });

      // console.log(foodCategoryElem);

let categoryParentElements =  `<div class="grid grid-cols-5 gap-x-5">
   ${foodCategoryElem.join("")}
  
</div> `;

let fullCategoryElements = categoryHeader + categoryParentElements;

export default fullCategoryElements;