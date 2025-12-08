const imgurl = [
  "./images/pookie1.jpeg",
  "./images/pookie2.jpeg",
  "./images/pookie3.jpeg",
  "./images/pookie4.jpeg",
];

let index = 0;
const img = document.getElementById("img");
img.src = imgurl[index];
const changePre = () => {
  if (index === 0) {
    index = imgurl.length - 1;
  } else {
    index--;
  }
  img.src=imgurl[index];

};

const changeNext = () => {
  if (index === imgurl.length - 1) {
    index = 0;
  } else {
    index++;
  }
  img.src = imgurl[index];
};
