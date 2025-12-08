const imgurl = [];

const sendData = new Promise((resolve, reject) => {
  const response = fetch("url", { method: "POST" }, data);
  if (!response.ok) {
    reject("data not fetched");
  }
  resolve(data);
});

const fetchData = async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();
  data.forEach((item) => {
    imgurl.push(item.image);
  });
  // console.log(imgurl);
};

// fetchData().then(()=>{
// img.src = imgurl[index];
// });

const data = async () => {
  await fetchData();
  img.src = imgurl[index];
};

data();

let index = 0;
console.log(imgurl[0]);
const img = document.getElementById("img");

const changePre = () => {
  if (index === 0) {
    index = imgurl.length - 1;
  } else {
    index--;
  }
  img.src = imgurl[index];
};

const changeNext = () => {
  if (index === imgurl.length - 1) {
    index = 0;
  } else {
    index++;
  }
  img.src = imgurl[index];
};
