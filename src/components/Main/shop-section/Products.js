// Proizvodi

import mUltivitaminCat from "../../../../src/assets/pictures/shopProducts/cat2.png";
import catFood from "../../../../src/assets/pictures/shopProducts/cat1.png";
import dogFood from "../../../../src/assets/pictures/shopProducts/dog.png";
import petPlate from "../../../../src/assets/pictures/shopProducts/PetPlate.png";
import birdWater from "../../../../src/assets/pictures/shopProducts/BirdWater.png";
import dogWater from "../../../../src/assets/pictures/shopProducts/DogWater.png";

import HeartIcon from "../../../assets/pictures/Heart icon/Heart.png";

const products = [
  {
    id: 1,
    src: mUltivitaminCat,
    alt: "Cat Food",
    title: "Multivitamin For Cat",
    price: "₦15,000.00",
    desc: "Lorem ipsum dolor sit amet consectetur. Vitae donec pellentesque ut eget tempor egestas diam.",
    like: HeartIcon,
    category: "Cats",
  },
  {
    id: 2,
    src: catFood,
    alt: "Cat Food Premium",
    title: "Cat Food",
    price: "₦15,000.00",
    desc: "Lorem ipsum dolor sit amet consectetur. Vitae donec pellentesque ut eget tempor egestas diam.",
    like: HeartIcon,
    category: "Cats",
  },
  {
    id: 3,
    src: dogFood,
    alt: "Dog Food",
    title: "Dog Food",
    price: "₦15,000.00",
    desc: "Lorem ipsum dolor sit amet consectetur. Vitae donec pellentesque ut eget tempor egestas diam.",
    like: HeartIcon,
    category: "Dogs",
  },
  {
    id: 4,
    src: petPlate,
    alt: "Dog Food",
    title: "Dog Plate",
    price: "₦15,000.00",
    desc: "Lorem ipsum dolor sit amet consectetur. Vitae donec pellentesque ut eget tempor egestas diam.",
    like: HeartIcon,
    category: "Dogs",
  },
  {
    id: 5,
    src: birdWater,
    alt: "Bird Water",
    title: "Bird Water",
    price: "₦15,000.00",
    desc: "Lorem ipsum dolor sit amet consectetur. Vitae donec pellentesque ut eget tempor egestas diam.",
    like: HeartIcon,
    category: "Birds",
  },
  {
    id: 6,
    src: dogWater,
    alt: "Dog Water",
    title: "Dog Water",
    price: "₦15,000.00",
    desc: "Lorem ipsum dolor sit amet consectetur. Vitae donec pellentesque ut eget tempor egestas diam.",
    like: HeartIcon,
    category: "Dogs",
  },
];

export default products;
