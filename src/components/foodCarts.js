
function foodCart(cartObj){
    // console.log(cartObj);

    return ` <div class="bg-white rounded-lg overflow-hidden">
              <div class="relative">
                <img data-food_id="${cartObj.id}" class="w-full h-[150px] cursor-pointer foodCartItem"
                  src="src/images/foods/${cartObj.image_url}"
                  alt="food"/>
                <img
                  class="absolute top-4 right-4 cursor-pointer"
                  src="src/images/love-icon.svg"
                  alt="love"
                />
              </div>
              <div class="flex justify-between items-center px-2 pt-2">
                <div>
                  <h4 class="text-body text-4">${cartObj.name}</h4>
                  <strong class="text-xl">$ ${cartObj.price}</strong>
                </div>
                <div class="bg-primary p-1.5 rounded-md">
                  <img
                    class="w-4 cursor-pointer"
                    src="src/images/plus.svg"
                    alt="plus"
                  />
                </div>
              </div>
              <div class="flex px-3 pb-3 py-0.5">
                <div class="flex items-center">
                  <img class="w-3.5" src="src/images/star.svg" alt="star img" />
                  <span class="text-body pl-1.5">${cartObj.rating}</span>
                </div>
                <div class="flex items-center ml-3">
                  <img
                    class="w-3.5"
                    src="src/images/clock.svg"
                    alt="clock img"
                  />
                  <span class="text-body pl-1.5">${cartObj.delivery_time}</span>
                </div>
              </div>
            </div>
 `;
};

export {
  foodCart
}