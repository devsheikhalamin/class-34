
function foodCategory(catObj){

 
    return ` <div
              class="food-category bg-white rounded-xl p-4 flex flex-col justify-center items-center cursor-pointer border-2 border-fuchsia-400"
            >
              <img
                class="w-[56px]"
                src="src/images/${catObj.img}"
                alt="burger-img"
              />
              <span class="text-[16px] font-[500] block pt-1.5 text-fuchsia-500"
                >${catObj.title}</span
              >
            </div>`;
};

export {
    foodCategory
}