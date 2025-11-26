
export function cartViewModal (foodObj){
    return `  <div class="bg-[#afaaaa91] w-full h-screen fixed top-0 left-0">
        <div class="w-[800px] rounded-[15px] h-[50%] bg-white flex mx-auto mt-[170px] overflow-hidden">
            <img class="w-[45%] object-cover" src="src/images/foods/${foodObj.image_url}" alt="food">
            <div class="w-[55%] p-[30px]">
                <h4 class="text-primary text-[20px] font-[500]">${foodObj.name}</h4>
                  
            <div class="flex">
                <div class="flex items-center">
                  <img class="w-3.5" src="src/images/star.svg" alt="star img">
                  <span class="text-body pl-1.5">${foodObj.rating}</span>
                </div>
                <div class="flex items-center ml-3">
                  <img class="w-3.5" src="src/images/clock.svg" alt="clock img">
                  <span class="text-body pl-1.5 text-[12px]">${foodObj.delivery_time}</span>
                </div>
              </div>
              <p>Category:<span class="text-primary"> Burger</span></p>
              <p class="text-body py-3">A faded television actor and his stunt double strive to achieve fame and success in the film industry during the final years.</p>
             
              <div class="flex gap-x-2">
             <button class="bg-primary px-4 py-2 rounded-[6px] text-white cursor-pointer" type="button">Add to cart - <span class="font-[600]"> $${foodObj.price}</span> </button>
              <button class="bg-black px-4 py-2 rounded-[6px] text-white cursor-pointer closeModal" type="button">cancel</button>
              </div>


            </div>

        </div>

    </div>
`;
}