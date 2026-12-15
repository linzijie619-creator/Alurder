let i=0, imgArr=new Array();  //宣告使用變數 i 及 陣列 imgArr
imgArr[0] = "https://github.com/linzijie619-creator/Alurder/blob/main/g.png?raw=true";
imgArr[1] = "https://github.com/linzijie619-creator/Alurder/blob/main/a.png?raw=true";
imgArr[2] = "https://openresearch.ed.ac.uk/wp-content/uploads/2024/07/github.jpg";

function showImg() {
  document.getElementById('ico').src = imgArr[i]; // 指定 img 的 src
  i = (i+1) % 3;  // 把 i加1 之後,除以3(因有三張圖輪播),將餘數再放回變數 i 裡
}

function show() {
  setInterval(showImg, 2000);  //每隔2秒呼叫一次showImg函數
}
