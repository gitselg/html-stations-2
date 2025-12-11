function changeBackgroundColor(e) {
  // ここに背景色を変える処理を書く。
  e.target.checked ? document.querySelector('#text').style.background = 'red': document.querySelector('#text').style.background = '#000';
}
