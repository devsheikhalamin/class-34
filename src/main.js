

import { headerSectionElements } from "./sections/header/header";
import leftSidebarElements from "./sections/leftSidebar/leftSidebar";
import { bannerSectionElements } from "./sections/mainSection/banner";
import fullCategoryElements from "./sections/mainSection/category";
import foodCartSectionElements from "./sections/mainSection/foodCarts";






let leftSidebar = document.getElementById ('leftSidebar');
leftSidebar.innerHTML = leftSidebarElements;

let headerSection = document.getElementById ('headerSection');
headerSection.innerHTML = headerSectionElements;

let banner = document.getElementById('banner');
banner.innerHTML = bannerSectionElements;


let categorySection = document.getElementById ('FoodCategory');
categorySection.innerHTML = fullCategoryElements;

let foodCartSection = document.getElementById ('foodCartSection');
foodCartSection.innerHTML = foodCartSectionElements ;






let a = 100;

console.log(a);
