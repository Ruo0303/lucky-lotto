function draw() {
    let arr=[];

    //抽出6個不重複號碼
    for(let i=0;i<6;i++){
        let num=Math.floor(Math.random() * 49)+1;

        //檢查是否重複
        if(arr.indexOf(num)===-1){ //indexOf會從頭到尾搜尋，如果還沒有這個元素就回傳-1
            arr.push(num); //將這個新元素+上
        }
        else{
            i--; //若重複，回到上輪重新抽取
        }
    }

    //按照數字大小排列
    arr.sort(function(a,b) {
        return a - b;
    })

    //顯示號碼
    let html = "";

    for(let i=0;i<arr.length;i++){
        html += "<div class='ball'>"+arr[i]+"</div>";
    }
    //將上方JS組好的字串加入html裡
    document.getElementById("numbers").innerHTML = html;

    //特別號
    let special = Math.floor(Math.random() * 49)+1;
    html += "<div class='special-wrap'>" +
        "<div class='special-text'>特別號</div>" +
        "<div class='ball special'>" + special + "</div>" +
        "</div>";

    document.getElementById("numbers").innerHTML = html;
}