import { mainMenuListItems } from "../../data/data,js";


console.log(mainMenuListItems);

let siteLogo = ` <div class="h-[55px] flex items-center">
                <a href="#">
                        <img src="src/images/logo.png" alt="yellow cafe" />
                 </a>
                  </div> `;

function mainMenuImg() {
  let output = mainMenuListItems.map(function (item) {
    return ` <li class="mb-[10px]">
            <a
              href="#"
              class="bg-primary block flex px-[10px] py-[8px] rounded-[6px]" >
               ${item.svg}
                <span class="block pl-[10px] text-white">${item.title}</span>
            </a>
          </li>`;
  });
  return output.join(" ");

   }              



  
 let mainMenu = ` <nav class="mt-[10px]">
        <ul>
        ${mainMenuImg()}
        </ul>
      </nav> `; 
      
      

let leftSidebarElements = siteLogo + mainMenu;

export default leftSidebarElements;